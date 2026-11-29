"""Build the standalone, offline edition using only the Python standard library."""

from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parent
archive = root / "indir" / "kumun-hafizasi.zip"
archive.parent.mkdir(exist_ok=True)
files = [
    root / name
    for name in (
        "index.html", "stil.css", "odalar.js", "zaman.js", "kilavuz.js",
        "ses.js", "sahne.js", "oyun.js", "THREE-LICENSE.txt",
    )
]
files.extend(p for p in sorted((root / "assets").iterdir()) if p.name != "oynanis.webp")

with ZipFile(archive, "w") as output:
    for source in files:
        payload = source.read_bytes()
        if source.name == "index.html":
            payload = payload.replace(b'href="../../index.html"', b'href="#home"')
        item = ZipInfo(source.relative_to(root).as_posix(), date_time=(2026, 1, 1, 0, 0, 0))
        item.external_attr = 0o100644 << 16
        output.writestr(item, payload, ZIP_DEFLATED, compresslevel=9)
