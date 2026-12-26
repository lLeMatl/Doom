#!/usr/bin/env python3
"""Download the user-provided MKV on the runner, extract its embedded
subtitle stream to SRT + WebVTT into doomplay/assets/subtitles/, and
compare timing stats with the existing fa subtitle. No media is committed
to git except the small subtitle files."""
import os, re, sys, json, shutil, subprocess, urllib.request, urllib.error, pathlib

UURL = ("https://s31.uupload.ir/files/marvelversepolaris/"
        "Avengers.Doomsday.2026.1080p.AV1.MarvelVerse.Final%20(4).mkv?play")
HF_SRT = "https://huggingface.co/datasets/Arman13468/doomplaypls/resolve/main/Avengers.Doomsday.2026.fa.srt"
OUT_DIR = pathlib.Path("doomplay/assets/subtitles")
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
lines = []
def log(s=""):
    s = str(s); print(s, flush=True); lines.append(s)

def run(cmd, timeout=1800):
    log("run: " + " ".join(cmd[:3]) + " ...")
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    return p.returncode, (p.stdout or ""), (p.stderr or "")

def cue_stats(text):
    stamps = re.findall(r"(\d{2}):(\d{2}):(\d{2})[.,](\d{3})\s+-->", text)
    secs = [int(h)*3600+int(m)*60+int(s)+int(ms)/1000 for h,m,s,ms in stamps]
    if not stamps: return (0, None, None)
    fmt = lambda x: f"{int(x//3600):02d}:{int(x%3600//60):02d}:{int(x%60):02d}"
    return (len(stamps), fmt(secs[0]), fmt(secs[-1]))

def main():
    tmp = pathlib.Path("/tmp/movie.mkv")
    log("downloading MKV (2.1GB) via curl...")
    rc, out, err = run(["curl", "-L", "--fail", "--retry", "3", "--retry-delay", "5",
                        "-A", UA, "-o", str(tmp), UURL], timeout=3600)
    log(f"curl rc={rc} size={tmp.stat().st_size if tmp.exists() else 0}")
    if rc != 0 or not tmp.exists() or tmp.stat().st_size < 10_000_000:
        log(f"curl failed tail={err[-500:]!r}")
        return 1
    ffprobe = shutil.which("ffprobe") or "ffprobe"
    ffmpeg = shutil.which("ffmpeg") or "ffmpeg"
    if not shutil.which("ffprobe"):
        p = subprocess.run("sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg", shell=True, capture_output=True, text=True, timeout=900)
        log(f"apt ffmpeg rc={p.returncode}")
    rc, out, err = run([ffprobe, "-v", "error", "-show_entries",
                        "stream=index,codec_type,codec_name", "-show_entries", "format=duration,size",
                        "-of", "json", str(tmp)], timeout=300)
    sub_idx = None
    try:
        d = json.loads(out)
        log(f"format: {d.get('format')}")
        for s in d.get("streams") or []:
            log(f" stream {s.get('index')}: {s.get('codec_type')} {s.get('codec_name')}")
            if s.get("codec_type") == "subtitle" and sub_idx is None:
                sub_idx = s.get("index")
    except Exception as e:
        log(f"ffprobe parse err: {e} stderr={err[:300]}")
        return 1
    if sub_idx is None:
        log("ERROR no subtitle stream found")
        return 1
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    srt = pathlib.Path("/tmp/embedded.srt"); vtt = pathlib.Path("/tmp/embedded.vtt")
    rc, out, err = run([ffmpeg, "-y", "-v", "error", "-i", str(tmp), "-map", f"0:{sub_idx}", "-c:s", "srt", str(srt)], timeout=900)
    log(f"ffmpeg srt rc={rc} size={srt.stat().st_size if srt.exists() else 0} err={err[:300]!r}")
    rc2, out2, err2 = run([ffmpeg, "-y", "-v", "error", "-i", str(srt), "-c:s", "webvtt", str(vtt)], timeout=300)
    log(f"ffmpeg vtt rc={rc2} size={vtt.stat().st_size if vtt.exists() else 0} err={err2[:300]!r}")
    if rc != 0 or not srt.exists() or srt.stat().st_size < 1000:
        return 1
    shutil.copyfile(srt, OUT_DIR / "Avengers.Doomsday.2026.fa.srt")
    if vtt.exists() and vtt.stat().st_size > 1000:
        shutil.copyfile(vtt, OUT_DIR / "Avengers.Doomsday.2026.fa.vtt")
    emb = srt.read_text(errors="ignore")
    log(f"embedded srt stats (cues, first, last): {cue_stats(emb)}")
    # compare with existing subtitle (HF direct, fallback live endpoint VTT)
    for label, url in [("HF srt", HF_SRT), ("live /api/subtitle VTT", "https://doomplay.altiora-ir.workers.dev/api/subtitle?once=1")]:
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=60) as r:
                body = r.read()
            log(f"existing {label}: status=200 bytes={len(body)} stats={cue_stats(body.decode('utf-8', errors='ignore'))}")
            break
        except Exception as e:
            log(f"existing {label}: failed {type(e).__name__}")
    log("DONE subtitle extraction")
    return 0

if __name__ == "__main__":
    code = 1
    try: code = main()
    except Exception as e:
        log(f"FATAL {type(e).__name__}: {e}"); code = 1
    finally:
        try: pathlib.Path("/tmp/summary.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
        except Exception: pass
    sys.exit(code)
