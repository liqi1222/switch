import os
from pathlib import Path
from tempfile import gettempdir


ARCHIVE = Path("F:/AI-Archive")
REFERENCE = Path(__file__).resolve().parents[1]
WORK_DIR = Path(os.environ["OT2_REFERENCE_DIR"]) if "OT2_REFERENCE_DIR" in os.environ else (
    ARCHIVE / "Work" / "OT2-reference"
    if ARCHIVE.is_absolute() and ARCHIVE.is_dir()
    else Path(gettempdir()) / "ot2ref"
)


def input_image(name):
    file = Path(name)
    if file.is_absolute():
        return file
    cached = WORK_DIR / file
    shipped_name = "world_solistia_4096.png" if file == Path("world.png") else file
    for candidate in (cached, REFERENCE / "maps" / shipped_name, REFERENCE / "work" / file):
        if candidate.is_file():
            return candidate
    return cached


def output_image(name):
    file = WORK_DIR / name
    file.parent.mkdir(parents=True, exist_ok=True)
    return file
