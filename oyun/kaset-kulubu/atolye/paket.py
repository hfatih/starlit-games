"""Create a portable HTML edition, with music, artwork and typefaces embedded."""
import argparse
import base64
from pathlib import Path
import re
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]


def data_uri(file, mime):
    encoded = base64.b64encode(file.read_bytes()).decode("ascii")
    return f"data:{mime};base64,{encoded}"


def script_body(file):
    code = file.read_text(encoding="utf-8")
    if "</script" in code.lower():
        raise ValueError(f"Script cannot be embedded: {file}")
    return f"<script>\n{code}</script>"


def script(match):
    name = match[1]
    code = script_body(ROOT / name)
    if name == "banka.js":
        scores = sorted((ROOT / "kasetler").glob("yuz-*.js"))
        kits = sorted((ROOT / "sesler").glob("set-*.js"))
        if len(scores) != 24 or len(kits) != 6:
            raise ValueError("Expected 24 scores and 6 drum kits")
        code += "\n" + "\n".join(map(script_body, kits + scores))
    return code


def bundle():
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    styles = (ROOT / "stil.css").read_text(encoding="utf-8")
    styles = re.sub(r'url\([\x22\x27]?(varlik/[^)\x22\x27]+\.woff)[\x22\x27]?\)',
                    lambda m: "url(" + data_uri(ROOT / m[1], "font/woff") + ")", styles)
    page, n = re.subn(r'<link rel="stylesheet" href="stil.css"\s*/?>',
                      lambda _: f"<style>\n{styles}</style>", page)
    if n != 1:
        raise ValueError("Missing stylesheet")
    page = page.replace('src="varlik/afis.webp"',
                        'src="' + data_uri(ROOT / "varlik/afis.webp", "image/webp") + '"')
    return re.sub(r'<script src="([^"]+)"></script>', script, page)


def build(output):
    output.parent.mkdir(parents=True, exist_ok=True)
    files = {"index.html": bundle().encode("utf-8")}
    for license_file in sorted((ROOT / "varlik").glob("*-OFL.txt")):
        files["lisanslar/" + license_file.name] = license_file.read_bytes()
    with ZipFile(output, "w") as archive:
        for name, data in files.items():
            info = ZipInfo(name, (2026, 12, 1, 0, 0, 0))
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=9)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    build(parser.parse_args().output)
