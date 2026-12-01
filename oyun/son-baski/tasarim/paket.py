"""Build the portable game from the same scripts and plates as the web edition."""
import argparse
import base64
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]


def inline_font(match):
    font = (root / match[1]).read_bytes()
    data = base64.b64encode(font).decode("ascii")
    return f"url(data:font/woff;base64,{data})"


def inline_script(match):
    script = (root / match[1]).read_text(encoding="utf-8")
    if "</script" in script.lower():
        raise ValueError(f"Inline script contains a closing tag in {match[1]}")
    return f"<script>\n{script}</script>"


def build(target):
    page = (root / "index.html").read_text(encoding="utf-8")
    css = (root / "stil.css").read_text(encoding="utf-8")
    css = re.sub(r"url\((assets/[^)]+\.woff)\)", inline_font, css)
    page, count = re.subn(r'<link rel="stylesheet" href="stil.css"\s*/?>',
                          lambda _: f"<style>\n{css}</style>", page)
    if count != 1:
        raise ValueError("The game must declare exactly one stylesheet")
    page = re.sub(r'<script src="([^"]+)"></script>', inline_script, page)
    files = {"index.html": page.encode("utf-8")}
    for license_file in sorted((root / "assets").glob("*-OFL.txt")):
        files["lisanslar/" + license_file.name] = license_file.read_bytes()
    target.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(target, "w") as archive:
        for name, data in files.items():
            info = ZipInfo(name, (2026, 12, 1, 0, 0, 0))
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
