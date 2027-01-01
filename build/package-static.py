"""Create the root-level shared-hosting archive from a tested production export."""
import argparse
import csv
import hashlib
import os
import shutil
import tempfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
ARCHIVE = ROOT / "sg-engineered-static.zip"
REPORTS = ROOT / "docs/redesign/handoff"
CACHE = ROOT / "node_modules/.cache/m13"
SUFFIXES = {".css", ".html", ".ico", ".js", ".pdf", ".png", ".svg", ".txt", ".webmanifest", ".woff2", ".xml"}


def sha(data):
    return hashlib.sha256(data).hexdigest()


def collect():
    files = {}
    for path in sorted(DIST.rglob("*")):
        name = path.relative_to(DIST).as_posix()
        if path.is_symlink() or any(piece.startswith(".") for piece in name.split("/")):
            raise ValueError(f"Unexpected link or hidden entry: {name}")
        if path.is_dir():
            continue
        if not path.is_file() or path.suffix not in SUFFIXES or "\\" in name:
            raise ValueError(f"Unexpected file in static build: {name}")
        files[name] = path.read_bytes()
    for name in ["index.html", "404.html", "sitemap.xml", "robots.txt", "site.webmanifest"]:
        if not files.get(name):
            raise ValueError(f"Missing {name}. Run npm run build first.")
    return files


def verify(path, files):
    with zipfile.ZipFile(path) as bundle:
        if sorted(bundle.namelist()) != sorted(files):
            raise ValueError("The archive file list differs from dist/")
        for name, payload in files.items():
            if bundle.read(name) != payload:
                raise ValueError(f"Content mismatch: {name}")


def inventory(files):
    REPORTS.mkdir(parents=True, exist_ok=True)
    with (REPORTS / "files.csv").open("w", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(["path", "bytes", "sha256"])
        for name, payload in files.items():
            writer.writerow([name, len(payload), sha(payload)])
    digest = sha(ARCHIVE.read_bytes())
    (REPORTS / "release.sha256").write_bytes(f"{digest}  {ARCHIVE.name}\n".encode())
    print("SHA-256", digest)


def package(files):
    CACHE.mkdir(parents=True, exist_ok=True)
    # Verify before replacing anything. Fixed ZIP metadata makes the same files
    # reproduce the same archive with the same Python and zlib versions.
    with tempfile.TemporaryDirectory(dir=CACHE) as temp:
        candidate = Path(temp) / ARCHIVE.name
        with zipfile.ZipFile(candidate, "w") as bundle:
            for name, payload in files.items():
                info = zipfile.ZipInfo(name)
                info.create_system = 3
                info.external_attr = 0o100644 << 16
                bundle.writestr(info, payload, compress_type=zipfile.ZIP_DEFLATED, compresslevel=9)
        verify(candidate, files)
        if ARCHIVE.exists():
            old = sha(ARCHIVE.read_bytes())
            if old == sha(candidate.read_bytes()):
                return
            backup = CACHE / ("previous-" + old + ".zip")
            if not backup.exists():
                shutil.copy2(ARCHIVE, backup)
            if sha(backup.read_bytes()) != old:
                raise ValueError("Could not verify the local rollback copy")
            print("Previous ZIP preserved at", backup)
        os.replace(candidate, ARCHIVE)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--verify", action="store_true", help="Check the current archive and receipt without writing")
    args = parser.parse_args()
    contents = collect()
    if args.verify:
        verify(ARCHIVE, contents)
        receipt = (REPORTS / "release.sha256").read_text(encoding="utf8").strip()
        if receipt != f"{sha(ARCHIVE.read_bytes())}  {ARCHIVE.name}":
            raise ValueError("ZIP checksum differs from the handoff receipt")
        with (REPORTS / "files.csv").open(encoding="utf8", newline="") as stream:
            rows = list(csv.reader(stream))[1:]
        if rows != [[n, str(len(data)), sha(data)] for n, data in contents.items()]:
            raise ValueError("File inventory differs from dist/")
    else:
        package(contents)
        verify(ARCHIVE, contents)
        inventory(contents)
    print(len(contents), "verified files,", sum(map(len, contents.values())), "bytes unpacked,",
          ARCHIVE.stat().st_size, "bytes in ZIP")
