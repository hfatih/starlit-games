"""Build the single-file offline game with local artwork, engine and lazy controller scripts."""
from pathlib import Path
import argparse
import base64
import json
import mimetypes
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]


def uri(f):
    mime = mimetypes.guess_type(f.name)[0] or "application/octet-stream"
    return "data:" + mime + ";base64," + base64.b64encode(f.read_bytes()).decode("ascii")


def raw(f):
    body = f.read_text(encoding="utf-8")
    if "</script" in body.lower():
        raise ValueError(f"Cannot inline {f}")
    return body


def html():
    page = (ROOT / "index.html").read_text()
    styles = (ROOT / "stil.css").read_text()
    styles = re.sub(r'url\([\x22\x27]?(varlik/[^)\x22\x27]+\.woff)[\x22\x27]?\)', lambda m: "url(" + uri(ROOT / m[1]) + ")", styles)
    page, n = re.subn(r'<link rel="stylesheet" href="stil.css"\s*/?>', lambda _: "<style>\n" + styles + "</style>", page)
    if n != 1:
        raise ValueError("Stylesheet missing")
    assets = {str(f.relative_to(ROOT/"varlik")): uri(f) for f in sorted((ROOT/"varlik").rglob("*")) if f.suffix in {".ogg",".webp",".png"}}
    page = page.replace('src="varlik/hero.webp"', 'src="'+assets.pop("hero.webp")+'"')
    def inline(match):
        name = match[1]
        code = "<script>\n" + raw(ROOT/name) + "\n</script>"
        if name == "kilavuz.js":
            parts = sorted((ROOT/"kontrol").glob("ucus-*.js"))
            if len(parts) != 72:
                raise ValueError("Incomplete flight computer")
            code += "\n" + "\n".join('<script type="text/plain" id="'+f.stem+'">\n'+raw(f)+"\n</script>" for f in parts)
        if name == "goruntu.js":
            code = "<script>const EnkazGomulu="+json.dumps(assets)+";</script>\n"+code
        return code
    return re.sub(r'<script src="([^"]+)"></script>', inline, page)


def build(target):
    target.parent.mkdir(parents=True,exist_ok=True)
    files = {"index.html":html().encode("utf-8"), "lisanslar/Phaser-MIT.txt":(ROOT/"motor/LICENSE.txt").read_bytes()}
    for f in sorted((ROOT/"varlik").glob("*-OFL.txt")):
        files["lisanslar/"+f.name] = f.read_bytes()
    with ZipFile(target,"w") as archive:
        for name,data in files.items():
            info = ZipInfo(name,(2026,12,4,0,0,0))
            info.external_attr=0o100644<<16
            archive.writestr(info,data,compress_type=ZIP_DEFLATED,compresslevel=9)


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output",type=Path)
    build(parser.parse_args().output)
