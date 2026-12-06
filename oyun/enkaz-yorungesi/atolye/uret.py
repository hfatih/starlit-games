"""Rebuild the controller bank within the project's physical source-line budget."""
from pathlib import Path
import argparse
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
SUFFIXES = {".html", ".js", ".css", ".cjs", ".cpp", ".py"}
TARGET = 1_000_000


def count(file):
    data = file.read_bytes()
    return data.count(b"\n") + int(bool(data) and not data.endswith(b"\n"))


def groups():
    result = {"motor": 0, "kontrol": 0, "oyun": 0}
    for f in ROOT.rglob("*"):
        if f.is_file() and f.suffix in SUFFIXES:
            folder = f.relative_to(ROOT).parts[0]
            result[folder if folder in ("motor", "kontrol") else "oyun"] += count(f)
    return result


def build():
    counts = groups()
    with tempfile.TemporaryDirectory() as temp:
        exe = Path(temp) / "compile"
        subprocess.run(["c++", "-std=c++17", "-O3", str(ROOT/"atolye/ucus_derleyici.cpp"), "-o", str(exe)], check=True)
        subprocess.run([str(exe), str(ROOT/"kontrol"), str(TARGET-counts["motor"]-counts["oyun"])], check=True)
    counts = groups()
    if sum(counts.values()) != TARGET:
        raise ValueError(counts)
    return counts


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--say", action="store_true")
    counts = groups() if parser.parse_args().say else build()
    for k, v in counts.items():
        print(k, v)
    print("toplam", sum(counts.values()))
