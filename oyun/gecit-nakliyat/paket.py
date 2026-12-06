"""Create the standalone offline edition using only the Python standard library."""
import base64
import json
import mimetypes
import re
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parent

def data_uri(path):
    mime = {".ogg": "audio/ogg", ".woff": "font/woff"}.get(path.suffix)
    mime = mime or mimetypes.guess_type(path.name)[0]
    return "data:" + mime + ";base64," + base64.b64encode(path.read_bytes()).decode("ascii")

def standalone():
    page = (ROOT / "index.html").read_text()
    style = (ROOT / "stil.css").read_text()
    style = re.sub(r"url\((varlik/[^)]+)\)", lambda m: "url(" + data_uri(ROOT / m[1]) + ")", style)
    page = re.sub(r'<link rel="stylesheet" href="stil.css"\s*/?>', lambda _: "<style>" + style + "</style>", page)
    scripts = re.findall(r'<script defer src="([^"]+)"></script>', page)
    assert scripts == ["surus.js", "manzara.js", "oyun.js"]
    page = re.sub(r'<script defer src="[^"]+"></script>', "", page)
    embedded = {p.name: data_uri(p) for p in sorted((ROOT / "varlik").iterdir())
                if p.suffix == ".ogg" or (p.suffix == ".webp" and p.name != "kapak.webp")}
    js = "\n".join((ROOT / s).read_text() for s in scripts)
    lookup = "const asset = (n) => 'varlik/' + n;"
    assert js.count(lookup) == 1
    js = js.replace(lookup, "const assets = " + json.dumps(embedded) + ";\nconst asset = (n) => assets[n];")
    assert "</script" not in js.lower()
    return page.replace("</body>", "<script>\n" + js + "\n</script></body>")

if __name__ == "__main__":
    target = ROOT.parents[1] / "indir/gecit-nakliyat.zip"
    with ZipFile(target, "w", ZIP_DEFLATED, compresslevel=9) as z:
        z.writestr("index.html", standalone())
        z.write(ROOT / "README.md", "README.md")
        for license_path in sorted((ROOT / "varlik").glob("*-OFL.txt")):
            z.write(license_path, "lisanslar/" + license_path.name)
    print(target, target.stat().st_size, "bytes")
