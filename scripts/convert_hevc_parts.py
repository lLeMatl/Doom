#!/usr/bin/env python3
"""Convert the user MKV (AV1) to HEVC MP4 in 4 parallel quarter jobs, then
assemble quarters into TWO final parts, upload them to GitHub Release
'movie-hevc-v1', delete the quarter assets, and commit two shifted subtitle
VTTs (part1/part2) to the branch. Audio is stream-copied; video is x265
preset=fast CRF=19 (visually lossless vs the ~2Mbps AV1 source; true x265
lossless measured ~18GB in bench issue #32, infeasible for 2 GitHub parts).

Modes: quarter (env SEG=0..3) | assemble
Env: GH_TOKEN, GH_REPO, SUMMARY_FILE(optional)
Never prints media content; only sizes/durations/codecs. Summary -> SUMMARY_FILE."""
import json, os, pathlib, re, shutil, subprocess, sys, time

UURL = ("https://s31.uupload.ir/files/marvelversepolaris/"
        "Avengers.Doomsday.2026.1080p.AV1.MarvelVerse.Final%20(4).mkv?play")
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
TAG = "movie-hevc-v1"
BASE = "Avengers.Doomsday.2026.HEVC"
PRESET, CRF = "fast", "19"
SUMMARY = os.environ.get("SUMMARY_FILE") or "/tmp/summary.txt"
OUT = []
def log(s=""):
    s = str(s); print(s, flush=True); OUT.append(s)

def flush_summary():
    try: pathlib.Path(SUMMARY).write_text("\n".join(OUT) + "\n", encoding="utf-8")
    except Exception: pass

def run(cmd, timeout=1800, check=False):
    p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
    if check and p.returncode != 0:
        raise RuntimeError(f"cmd failed rc={p.returncode}: {' '.join(cmd[:4])}... errtail={ (p.stderr or '')[-400:]!r}")
    return p.returncode, (p.stdout or ""), (p.stderr or "")

def ensure_tools():
    need = []
    if not shutil.which("ffmpeg"): need.append("ffmpeg")
    if not shutil.which("ffprobe") and "ffmpeg" not in need: need.append("ffmpeg")
    if not shutil.which("aria2c"): need.append("aria2")
    if need:
        pkgs = sorted(set(need))
        log(f"installing tools: {pkgs}")
        rc, o, e = run(["sudo", "apt-get", "update", "-qq"], timeout=900)
        rc, o, e = run(["sudo", "apt-get", "install", "-y", "-qq"] + pkgs, timeout=900)
        log(f"apt rc={rc}")
    log(f"ffmpeg={'y' if shutil.which('ffmpeg') else 'N'} aria2c={'y' if shutil.which('aria2c') else 'N'} gh={'y' if shutil.which('gh') else 'N'}")

def download_movie(dest):
    if dest.exists() and dest.stat().st_size > 2_000_000_000:
        log(f"movie already present size={dest.stat().st_size}"); return True
    t0 = time.monotonic()
    if shutil.which("aria2c"):
        rc, o, e = run(["aria2c", "-x16", "-s16", "-k1M", "--max-tries=5", "--retry-wait=5",
                        "-d", str(dest.parent), "-o", dest.name, "-A", UA, UURL], timeout=7200)
        log(f"aria2c rc={rc} secs={time.monotonic()-t0:.0f} tail={e[-300:]!r}")
        if rc == 0 and dest.exists() and dest.stat().st_size > 2_000_000_000:
            return True
        log("aria2c failed/incomplete, falling back to curl")
    rc, o, e = run(["curl", "-L", "--fail", "--retry", "3", "--retry-delay", "5",
                    "-A", UA, "-o", str(dest), UURL], timeout=7200)
    log(f"curl rc={rc} secs={time.monotonic()-t0:.0f} size={dest.stat().st_size if dest.exists() else 0}")
    return rc == 0 and dest.exists() and dest.stat().st_size > 2_000_000_000

def probe_duration(path):
    rc, o, e = run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size",
                    "-show_entries", "stream=codec_name,codec_type,width,height",
                    "-of", "json", str(path)], timeout=300)
    d = json.loads(o) if rc == 0 and o else {}
    dur = float(d.get("format", {}).get("duration") or 0)
    return dur, d

def gh_release_exists():
    rc, o, e = run(["gh", "release", "view", TAG], timeout=180)
    return rc == 0

def ensure_release():
    for attempt in range(5):
        if gh_release_exists():
            return True
        rc, o, e = run(["gh", "release", "create", TAG, "--title", "Avengers Doomsday 2026 - HEVC two parts",
                        "--notes", "HEVC (x265 fast CRF19) conversion of the user MKV, two sequential parts for DoomPlay player."], timeout=300)
        log(f"release create attempt={attempt} rc={rc} err={e[-200:]!r}")
        if rc == 0 or gh_release_exists():
            return True
        time.sleep(15)
    return gh_release_exists()

def upload_asset(path):
    name = pathlib.Path(path).name
    for attempt in range(1, 6):
        rc, o, e = run(["gh", "release", "upload", TAG, str(path), "--clobber"], timeout=3600)
        log(f"upload {name} attempt={attempt} rc={rc} err={e[-200:]!r}")
        if rc == 0:
            return True
        time.sleep(20)
    return False

def delete_asset(name):
    rc, o, e = run(["gh", "release", "delete-asset", TAG, name, "--yes"], timeout=300)
    log(f"delete-asset {name} rc={rc}")
    return rc == 0

def do_quarter():
    seg = int(os.environ.get("SEG") or 0)
    log(f"=== convert quarter seg={seg} preset={PRESET} crf={CRF} ===")
    ensure_tools()
    movie = pathlib.Path("/tmp/movie.mkv")
    if not download_movie(movie):
        log("ERROR download failed"); return 1
    dur, info = probe_duration(movie)
    log(f"source duration={dur:.2f}s streams={[(s.get('codec_type'), s.get('codec_name')) for s in info.get('streams') or []]}")
    if dur <= 0: return 1
    qdur = dur / 4.0
    start = qdur * seg
    segdur = qdur if seg < 3 else dur - start
    out = pathlib.Path(f"/tmp/{BASE}.q{seg+1}.mp4")
    log(f"encoding seg={seg} start={start:.2f} segdur={segdur:.2f} -> {out.name}")
    t0 = time.monotonic()
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-stats_period", "120",
           "-ss", f"{start:.3f}", "-i", str(movie), "-t", f"{segdur:.3f}",
           "-c:v", "libx265", "-preset", PRESET, "-crf", CRF, "-level", "5",
           "-pix_fmt", "yuv420p", "-tag:v", "hvc1", "-movflags", "+faststart",
           "-c:a", "copy", "-f", "mp4", "-y", str(out)]
    rc, o, e = run(cmd, timeout=19800)
    el = time.monotonic() - t0
    if rc != 0 or not out.exists() or out.stat().st_size == 0:
        log(f"ERROR encode failed rc={rc} secs={el:.0f} errtail={e[-600:]!r}"); return 1
    odur, oinfo = probe_duration(out)
    vcodec = next((s.get("codec_name") for s in oinfo.get("streams") or [] if s.get("codec_type") == "video"), "?")
    log(f"ENCODED seg={seg} secs={el:.0f} out_dur={odur:.2f} size={out.stat().st_size} vcodec={vcodec} asset={out.name}")
    if vcodec != "hevc":
        log("ERROR output video codec is not hevc"); return 1
    if not ensure_release():
        log("ERROR release ensure failed"); return 1
    if not upload_asset(out):
        log("ERROR upload failed"); return 1
    log(f"UPLOADED seg={seg} {out.name} bytes={out.stat().st_size}")
    return 0

def ts_to_sec(s):
    # accepts both HH:MM:SS.mmm and MM:SS.mmm (ffmpeg webvtt uses MM:SS under 1h)
    parts = s.split(":")
    if len(parts) == 3:
        h, m, rest = parts; hours = int(h)
    else:
        m, rest = parts; hours = 0
    sec, ms = rest.split(".")
    return hours*3600 + int(m)*60 + int(sec) + int(ms)/1000.0

def sec_to_ts(x):
    x = max(0.0, x)
    h = int(x//3600); m = int((x-h*3600)//60); s = x-h*3600-m*60
    return f"{h:02d}:{m:02d}:{int(s):02d}.{int(round((s-int(s))*1000)):03d}"

def shift_subtitles(vtt_path, part1dur, out1, out2):
    text = pathlib.Path(vtt_path).read_text(encoding="utf-8")
    blocks = re.split(r"\n\s*\n", text.strip())
    head = blocks[0] if blocks and blocks[0].startswith("WEBVTT") else "WEBVTT"
    cues = blocks[1:] if blocks and blocks[0].startswith("WEBVTT") else blocks
    pat = re.compile(r"^(?:\d{2}:)?\d{2}:\d{2}\.\d{3}\s+-->\s+(?:\d{2}:)?\d{2}:\d{2}\.\d{3}(.*)$", re.M)
    p1, p2 = [head], [head]
    for b in cues:
        m = pat.search(b)
        if not m: continue
        _ts = re.findall(r"(?:\d{2}:)?\d{2}:\d{2}\.\d{3}", m.group(0))
        st, en = ts_to_sec(_ts[0]), ts_to_sec(_ts[1])
        tail = m.group(1) or ""
        if st < part1dur:
            nb = pat.sub(f"{sec_to_ts(st)} --> {sec_to_ts(min(en, part1dur))}{tail}", b, count=1)
            p1.append(nb)
        if en > part1dur:
            nb = pat.sub(f"{sec_to_ts(max(0.0, st-part1dur))} --> {sec_to_ts(en-part1dur)}{tail}", b, count=1)
            p2.append(nb)
    pathlib.Path(out1).write_text("\n\n".join(p1) + "\n", encoding="utf-8")
    pathlib.Path(out2).write_text("\n\n".join(p2) + "\n", encoding="utf-8")
    log(f"subtitles: part1 cues={len(p1)-1} part2 cues={len(p2)-1} boundary={part1dur:.2f}")

def do_assemble():
    log(f"=== assemble two HEVC parts (tag={TAG}) ===")
    ensure_tools()
    log("downloading quarter assets from release...")
    parts_dir = pathlib.Path("/tmp/parts"); parts_dir.mkdir(exist_ok=True)
    rc, o, e = run(["gh", "release", "download", TAG, "--pattern", f"{BASE}.q*.mp4", "-D", str(parts_dir), "--clobber"], timeout=3600)
    qs = sorted(parts_dir.glob(f"{BASE}.q*.mp4"))
    log(f"release download rc={rc} quarters={[q.name for q in qs]}")
    if rc != 0 or len(qs) != 4:
        log("ERROR expected 4 quarter assets"); return 1
    finals = []
    for pi, pair in enumerate([(qs[0], qs[1]), (qs[2], qs[3])], start=1):
        lst = pathlib.Path(f"/tmp/concat{pi}.txt")
        lst.write_text("".join(f"file '{q}'\n" for q in pair), encoding="utf-8")
        out = pathlib.Path(f"/tmp/{BASE}.part{pi}.mp4")
        rc, o, e = run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0",
                        "-i", str(lst), "-c", "copy", "-movflags", "+faststart", "-f", "mp4", "-y", str(out)], timeout=3600)
        if rc != 0 or not out.exists():
            log(f"ERROR concat part{pi} rc={rc} err={e[-400:]!r}"); return 1
        odur, oinfo = probe_duration(out)
        vcodec = next((s.get("codec_name") for s in oinfo.get("streams") or [] if s.get("codec_type") == "video"), "?")
        log(f"PART{pi} dur={odur:.3f} size={out.stat().st_size} vcodec={vcodec} asset={out.name}")
        finals.append((out, odur))
        if out.stat().st_size > 2_000_000_000:
            log(f"ERROR part{pi} exceeds GitHub release 2GB limit: {out.stat().st_size}")
            return 1
    part1_dur = finals[0][1]
    log(f"PART1_DUR={part1_dur:.3f}")
    for out, _ in finals:
        if not upload_asset(out):
            log(f"ERROR upload {out.name} failed"); return 1
    for q in qs:
        delete_asset(q.name)
    # shifted subtitles -> commit to branch
    src_vtt = pathlib.Path("doomplay/assets/subtitles/Avengers.Doomsday.2026.fa.vtt")
    o1 = pathlib.Path("doomplay/assets/subtitles/Avengers.Doomsday.2026.fa.hevc-part1.vtt")
    o2 = pathlib.Path("doomplay/assets/subtitles/Avengers.Doomsday.2026.fa.hevc-part2.vtt")
    shift_subtitles(src_vtt, part1_dur, o1, o2)
    branch = os.environ.get("GITHUB_REF_NAME") or "arena/c413cff2-doom"
    run(["git", "config", "user.name", "github-actions[bot]"])
    run(["git", "config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"])
    run(["git", "add", str(o1), str(o2)], check=True)
    rc, o, e = run(["git", "commit", "-m", "subtitles: HEVC two-part shifted VTT files (part1/part2)"])
    log(f"subtitle commit rc={rc} {o[-200:]!r} {e[-200:]!r}")
    if rc == 0:
        rc, o, e = run(["git", "push", "origin", f"HEAD:{branch}"], timeout=600)
        log(f"subtitle push attempt1 rc={rc} err={e[-300:]!r}")
        if rc != 0:
            run(["git", "fetch", "origin", branch], timeout=300)
            rc2, o2txt, e2 = run(["git", "rebase", f"origin/{branch}"], timeout=300)
            log(f"rebase rc={rc2} err={e2[-300:]!r}")
            rc, o, e = run(["git", "push", "origin", f"HEAD:{branch}"], timeout=600)
            log(f"subtitle push attempt2 rc={rc} err={e[-300:]!r}")
    log(f"RELEASE_URL=https://github.com/lLeMatl/Doom/releases/tag/{TAG}")
    log("=== assemble done ===")
    return 0

if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "quarter"
    try:
        rc = do_quarter() if mode == "quarter" else do_assemble()
    except Exception as e:
        log(f"FATAL {type(e).__name__}: {e}"); rc = 1
    flush_summary()
    sys.exit(rc)
