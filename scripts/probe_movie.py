#!/usr/bin/env python3
"""Probe the user-provided MKV URL + existing DoomPlay HLS/subtitle setup.
Runner-only diagnostics. Prints headers (whitelisted), container magic,
ffprobe stream info, Chrome canPlayType results, existing playlist stats,
subtitle endpoint stats (timestamps only, no dialogue lines)."""
import os, re, sys, json, shutil, subprocess, urllib.request, urllib.error, urllib.parse, pathlib

UURL = ("https://s31.uupload.ir/files/marvelversepolaris/"
        "Avengers.Doomsday.2026.1080p.AV1.MarvelVerse.Final%20(4).mkv?play")
HF_PLAYLIST = "https://huggingface.co/datasets/Arman13468/doomplaypls/resolve/main/movie.m3u8"
SUB_URL = "https://doomplay.altiora-ir.workers.dev/api/subtitle?once=1"
UA = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36")
lines = []
def log(s=""):
    s = str(s); print(s, flush=True); lines.append(s)

def req(url, method="GET", headers=None, cap=None, timeout=60):
    h = {"User-Agent": UA, "Accept": "*/*", "Accept-Encoding": "identity"}
    if headers: h.update(headers)
    r = urllib.request.Request(url, headers=h, method=method)
    try:
        resp = urllib.request.urlopen(r, timeout=timeout)
    except urllib.error.HTTPError as e:
        resp = e
    except Exception as e:
        log(f"ERR {method} {urllib.parse.urlsplit(url).netloc}{urllib.parse.urlsplit(url).path[-40:]}: {type(e).__name__}: {e}")
        return 0, {}, b""
    hdrs = {k.lower(): v for k, v in resp.headers.items()}
    body = b""
    try:
        if method != "HEAD":
            if cap:
                while len(body) < cap:
                    chunk = resp.read(min(65536, cap - len(body)))
                    if not chunk: break
                    body += chunk
            else:
                body = resp.read()
    except Exception as e:
        log(f"read err: {type(e).__name__}: {e}")
    try: resp.close()
    except Exception: pass
    return getattr(resp, "status", 0), hdrs, body

def show(label, st, hdrs, body):
    keep = ["content-type", "content-length", "content-range", "accept-ranges",
            "access-control-allow-origin", "access-control-allow-headers",
            "access-control-expose-headers", "content-disposition", "cache-control", "location"]
    log(f"{label}: status={st} bytes={len(body)}")
    for k in keep:
        if k in hdrs:
            v = hdrs[k]
            if k == "location":
                u = urllib.parse.urlsplit(v)
                v = f"{u.scheme}://{u.netloc}/...{u.path[-30:]}"
            log(f"  {k}: {v[:220]}")

def main():
    log(f"probe at {UURL[:60]}...")
    st, hd, _ = req(UURL, method="HEAD", timeout=60)
    show("HEAD mkv", st, hd, b"")
    st, hd, first = req(UURL, headers={"Range": "bytes=0-1048575"}, cap=1048576, timeout=120)
    show("RANGE 0-1MB mkv", st, hd, first)
    if first:
        log(f"magic16: {first[:16].hex()} ascii={first[:16]!r}")
    # total size via suffix range probe on headers only (cap small)
    st3, hd3, _ = req(UURL, headers={"Range": "bytes=0-0"}, cap=2, timeout=60)
    log(f"RANGE 1byte: status={st3} content-range={hd3.get('content-range')} accept-ranges={hd3.get('accept-ranges')} acao={hd3.get('access-control-allow-origin')}")

    sample = pathlib.Path("/tmp/sample_head.mkv")
    st4, hd4, body = req(UURL, headers={"Range": "bytes=0-33554431"}, cap=33554432, timeout=300)
    log(f"RANGE 0-32MB: status={st4} got={len(body)} content-range={hd4.get('content-range')}")
    ffprobe = shutil.which("ffprobe")
    if not ffprobe:
        log("ffprobe missing, trying apt-get install ffmpeg...")
        try:
            p = subprocess.run("sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg", shell=True, capture_output=True, text=True, timeout=900)
            log(f"apt rc={p.returncode}")
            ffprobe = shutil.which("ffprobe")
        except Exception as e:
            log(f"apt err: {e}")
    if ffprobe and body:
        sample.write_bytes(body)
        try:
            p = subprocess.run([ffprobe, "-v", "error", "-show_entries",
                                "stream=index,codec_type,codec_name,profile,width,height,avg_frame_rate,channels,sample_rate",
                                "-show_entries", "stream_tags=language,title",
                                "-show_entries", "format=duration,size,bit_rate,format_name",
                                "-of", "json", str(sample)],
                               capture_output=True, text=True, timeout=180)
            log(f"ffprobe rc={p.returncode} (partial file; duration may be missing)")
            try:
                d = json.loads(p.stdout)
                fmt = d.get("format") or {}
                log(f"format: {fmt.get('format_name')} duration={fmt.get('duration')} size_field={fmt.get('size')} bitrate={fmt.get('bit_rate')}")
                for s in d.get("streams") or []:
                    tags = s.get("tags") or {}
                    log(f" stream {s.get('index')}: {s.get('codec_type')} {s.get('codec_name')} profile={s.get('profile')} {s.get('width')}x{s.get('height')} fps={s.get('avg_frame_rate')} ch={s.get('channels')} sr={s.get('sample_rate')} lang={tags.get('language')} title={str(tags.get('title'))[:40]}")
            except Exception as e:
                log(f"ffprobe parse err {e}; stderr={p.stderr[:400]}")
        except Exception as e:
            log(f"ffprobe run err: {e}")

    # Chrome canPlayType
    chrome = shutil.which("google-chrome") or shutil.which("google-chrome-stable") or shutil.which("chromium") or shutil.which("chromium-browser")
    log(f"chrome binary: {chrome}")
    if chrome:
        types = ["video/x-matroska", "video/x-matroska; codecs=av01.0.05M.08",
                 'video/mp4; codecs="av01.0.05M.08"', 'video/mp4; codecs="av01.0.05M.08, mp4a.40.2"',
                 'video/mp4; codecs="avc1.640028, mp4a.40.2"', 'video/webm; codecs="vp9, opus"',
                 "application/x-mpegURL", "video/mp4"]
        html = ("<!doctype html><body><pre id=o></pre><script>"
                "var v=document.createElement('video');var out=[];"
                + "".join([f"out.push({json.dumps(t)}+' = '+v.canPlayType({json.dumps(t)}));" for t in types])
                + "document.getElementById('o').textContent='CANPLAY\\n'+out.join('\\n');</script></body>")
        hp = pathlib.Path("/tmp/canplay.html"); hp.write_text(html)
        try:
            p = subprocess.run([chrome, "--headless=new", "--no-sandbox", "--disable-gpu", "--dump-dom",
                                f"file://{hp}"], capture_output=True, text=True, timeout=60)
            for line in (p.stdout or "").splitlines():
                if "CANPLAY" in line or "video/" in line or "application/" in line:
                    log("chrome: " + re.sub(r"<[^>]+>", " ", line).strip()[:300])
        except Exception as e:
            log(f"chrome err: {e}")
    else:
        log("chrome: not available")

    # existing HF playlist
    st5, hd5, pl = req(HF_PLAYLIST, timeout=60)
    log(f"HF playlist: status={st5} bytes={len(pl)} ct={hd5.get('content-type')} acao={hd5.get('access-control-allow-origin')}")
    if pl:
        text = pl.decode("utf-8", errors="ignore")
        ls = text.splitlines()
        log(f" playlist lines={len(ls)} first={ls[:5]}")
        durs = [float(m.group(1)) for m in (re.match(r"#EXTINF:([\d.]+)", x.strip()) for x in ls) if m]
        segs = [x.strip() for x in ls if x.strip() and not x.startswith("#")]
        log(f" segments={len(segs)} sample={segs[:3]} total_extinf_duration={sum(durs):.1f}s")

    # live subtitle endpoint shape (timestamps only)
    st6, hd6, sub = req(SUB_URL, timeout=60)
    log(f"subtitle endpoint: status={st6} bytes={len(sub)} ct={hd6.get('content-type')}")
    if sub:
        txt = sub.decode("utf-8", errors="ignore")
        stamps = re.findall(r"(\d{2}:\d{2}:\d{2}[.,]\d{3})\s+-->", txt)
        log(f" cues={txt.count('-->')} first_ts={stamps[0] if stamps else None} last_ts={stamps[-1] if stamps else None} starts_webvtt={txt[:6]!r}")
    log("DONE probe")
    return 0

if __name__ == "__main__":
    code = 1
    try: code = main()
    except Exception as e:
        log(f"FATAL {type(e).__name__}: {e}"); code = 1
    finally:
        try:
            pathlib.Path("/tmp/summary.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
        except Exception: pass
    sys.exit(code)
