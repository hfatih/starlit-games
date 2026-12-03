"""Embed the station, timetables, dispatch replays and local media in a portable HTML edition."""
import argparse
import base64
import json
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]


def uri(file, mime):
    return "data:" + mime + ";base64," + base64.b64encode(file.read_bytes()).decode("ascii")


def script(file):
    content = file.read_text(encoding="utf-8")
    if "</script" in content.lower():
        raise ValueError(file)
    return "<script>\n" + content + "</script>"


def scripts(match):
    name = match[1]
    tag = script(ROOT / name)
    if name == "arsiv.js":
        parts = sorted((ROOT / "arsiv").glob("defter-*.js"))
        if not parts:
            raise ValueError("Missing timetable archive")
        tag += "\n" + "\n".join(map(script, parts))
    if name == "istasyon.js":
        sounds = {f.stem: uri(f, "audio/ogg") for f in (ROOT / "varlik/ses").glob("*.ogg")}
        if len(sounds) != 7:
            raise ValueError("Missing station audio")
        tag = "<script>const MakasGomulu=" + json.dumps(sounds) + ";</script>\n" + tag
    return tag


def build(output):
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    styles = (ROOT / "stil.css").read_text(encoding="utf-8")
    styles = re.sub(r'url\([\x22\x27]?(varlik/[^)\x22\x27]+\.woff)[\x22\x27]?\)', lambda m: "url(" + uri(ROOT / m[1], "font/woff") + ")", styles)
    page, n = re.subn(r'<link rel="stylesheet" href="stil.css"\s*/?>', lambda _: "<style>\n" + styles + "</style>", page)
    if n != 1:
        raise ValueError("Missing stylesheet")
    page = page.replace('src="varlik/panorama.webp"', 'src="' + uri(ROOT / "varlik/panorama.webp", "image/webp") + '"')
    page = re.sub(r'<script src="([^"]+)"></script>', scripts, page)
    output.parent.mkdir(parents=True, exist_ok=True)
    entries = {"index.html": page.encode("utf-8")}
    for f in sorted((ROOT / "varlik").glob("*-OFL.txt")):
        entries["lisanslar/" + f.name] = f.read_bytes()
    with ZipFile(output, "w") as archive:
        for name, data in entries.items():
            info = ZipInfo(name, (2026, 12, 4, 0, 0, 0))
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
