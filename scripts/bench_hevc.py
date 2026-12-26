#!/usr/bin/env python3
"""Benchmark AV1 -> HEVC (x265) settings on the runner: encode short samples,
measure fps + bitrate, extrapolate per-half time/size. Also probes GitHub
Release asset Range/CORS headers with a temporary tiny release (deleted after).
Prints only numbers/metadata (no media content). Summary -> /tmp/summary.txt"""
import json, os, pathlib, shutil, subprocess, sys, time

UURL = ("https://s31.uupload.ir/files/marvelversepolaris/"
        "Avengers.Doomsday.2026.1080p.AV1.MarvelVerse.Final%20(4).mkv?play")
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
OUT = []
def log(s=""):
    s = str(s); print(s, flush=True); OUT.append(s)

def run(cmd, timeout=1800):
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    return p.returncode, (p.stdout or ""), (p.stderr or "")

def main():
    log("=== HEVC benchmark (AV1 1080p60 -> x265) ===")
    if not shutil.which("ffprobe"):
        p = subprocess.run("sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg", shell=True, capture_output=True, text=True, timeout=900)
        log(f"apt ffmpeg rc={p.returncode}")
    rc, out, err = run(["ffmpeg", "-version"], 60)
    log("ffmpeg: " + (out.splitlines()[0] if out else err[:120]))
    rc, out, err = run(["ffmpeg", "-hide_banner", "-encoders"], 60)
    log(f"libx265 encoder present: {'libx265' in out}")

    tmp = pathlib.Path("/tmp/movie.mkv")
    t0 = time.monotonic()
    rc, out, err = run(["curl", "-L", "--fail", "--retry", "3", "--retry-delay", "5",
                        "-A", UA, "-o", str(tmp), UURL], timeout=3600)
    log(f"download rc={rc} size={tmp.stat().st_size if tmp.exists() else 0} secs={time.monotonic()-t0:.0f}")
    if rc != 0 or not tmp.exists() or tmp.stat().st_size < 10_000_000:
        log(f"download failed tail={err[-400:]!r}")
        return 1

    rc, out, err = run(["ffprobe", "-v", "error", "-show_entries",
                        "stream=index,codec_type,codec_name,width,height,avg_frame_rate,r_frame_rate,bit_rate",
                        "-show_entries", "format=duration,size,bit_rate", "-of", "json", str(tmp)], 120)
    dur = None
    try:
        d = json.loads(out)
        log(f"format: {d.get('format')}")
        for s in d.get("streams") or []:
            log(f" stream {s.get('index')}: {s.get('codec_type')} {s.get('codec_name')} {s.get('width')}x{s.get('height')} fps={s.get('avg_frame_rate') or s.get('r_frame_rate')} br={s.get('bit_rate')}")
        dur = float(d["format"]["duration"])
    except Exception as e:
        log(f"ffprobe parse err: {e} {err[:200]}")
        return 1
    half = dur / 2.0
    log(f"duration={dur:.1f}s half={half:.1f}s")

    settings = [("veryfast", 19), ("veryfast", 21), ("fast", 19), ("medium", 20)]
    samples = [("t300", 300), ("t4000", 4000)]
    results = {}
    for preset, crf in settings:
        bits = []; fpss = []; secs_tot = 0.0; frames = 0
        for sname, ss in samples:
            o = pathlib.Path(f"/tmp/bench_{preset}_{crf}_{sname}.mp4")
            cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-ss", str(ss), "-i", str(tmp),
                   "-t", "20", "-an", "-c:v", "libx265", "-preset", preset, "-crf", str(crf),
                   "-pix_fmt", "yuv420p", "-tag:v", "hvc1", "-f", "mp4", "-y", str(o)]
            ta = time.monotonic()
            rc, out, err = run(cmd, timeout=1200)
            el = time.monotonic() - ta
            if rc != 0 or not o.exists() or o.stat().st_size == 0:
                log(f"{preset} crf{crf} {sname}: FAIL rc={rc} err={err[-300:]!r}")
                continue
            sz = o.stat().st_size
            nframes = 20 * 60  # 60fps source, 20s sample
            # count actual frames cheaply via ffprobe nb_frames (mp4 header)
            rc2, out2, _ = run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0",
                                "-show_entries", "stream=nb_read_frames", "-of", "csv=p=0", str(o)], 300)
            try: nframes = int((out2.strip().splitlines() or ["1200"])[0])
            except Exception: pass
            mbps = sz * 8 / 20 / 1e6
            fps = nframes / el if el else 0
            bits.append(mbps); fpss.append(fps); secs_tot += el; frames += nframes
            log(f"{preset} crf{crf} {sname}: secs={el:.1f} frames={nframes} fps={fps:.1f} size={sz} mbps={mbps:.2f}")
            o.unlink(missing_ok=True)
        if bits:
            avg_b = sum(bits)/len(bits); avg_f = frames/max(secs_tot, 0.001)
            half_frames = half * 60
            results[(preset, crf)] = (avg_b, avg_f)
            log(f"==> preset={preset} crf={crf}: avg={avg_b:.2f}Mbps fps={avg_f:.1f} | HALF est: {avg_b*half/8/1e6:.2f}GB, full {avg_b*dur/8/1e6:.2f}GB | half time {half_frames/avg_f/3600:.2f}h, quarter {half_frames/avg_f/7200:.2f}h")

    # true lossless feasibility sample (10s, ultrafast crf0)
    o = pathlib.Path("/tmp/bench_lossless.mp4")
    ta = time.monotonic()
    rc, out, err = run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-ss", "300", "-i", str(tmp),
                        "-t", "10", "-an", "-c:v", "libx265", "-preset", "ultrafast", "-crf", "0",
                        "-pix_fmt", "yuv420p", "-tag:v", "hvc1", "-f", "mp4", "-y", str(o)], timeout=1200)
    el = time.monotonic() - ta
    if rc == 0 and o.exists():
        sz = o.stat().st_size
        log(f"lossless crf0 ultrafast 10s: secs={el:.1f} size={sz} mbps={sz*8/10/1e6:.1f} -> extrapolated full {sz*8/10*dur/8/1e9:.1f}GB")
        o.unlink(missing_ok=True)
    else:
        log(f"lossless sample failed rc={rc} err={err[-300:]!r}")

    # --- GitHub Release asset Range/CORS probe (temp release, deleted after)
    log("--- release asset probe ---")
    tag = f"tmp-hevc-probe-{int(time.time())}"
    probe = pathlib.Path("/tmp/probe.txt"); probe.write_text("probe\n")
    env = dict(os.environ)
    rc, out, err = run(["gh", "release", "create", tag, "--title", "tmp probe (auto-delete)", "--notes", "tmp"], 180)
    log(f"release create rc={rc} err={err[-200:]!r}")
    if rc == 0:
        try:
            rc, out, err = run(["gh", "release", "upload", tag, str(probe)], 180)
            log(f"release upload rc={rc}")
            url = f"https://github.com/lLeMatl/Doom/releases/download/{tag}/probe.txt"
            rc, out, err = run(["curl", "-sIL", "--max-redirs", "10", "-H", "Origin: https://doomplay.altiora-ir.workers.dev",
                                "-H", "Range: bytes=0-3", url], 120)
            keep = [ln for ln in out.splitlines() if any(k in ln.lower() for k in
                    ["http/", "access-control", "accept-ranges", "content-range", "content-length", "location:"])]
            log("release HEAD+Range headers:\n" + "\n".join(keep[:40]))
        finally:
            rc, out, err = run(["gh", "release", "delete", tag, "--yes", "--cleanup-tag"], 180)
            log(f"release delete rc={rc} err={err[-200:]!r}")
    log("=== bench done ===")
    return 0

if __name__ == "__main__":
    try: rc = main()
    except Exception as e:
        log(f"FATAL {type(e).__name__}: {e}"); rc = 1
    try: pathlib.Path("/tmp/summary.txt").write_text("\n".join(OUT)[:14000], encoding="utf-8")
    except Exception: pass
    sys.exit(rc)
