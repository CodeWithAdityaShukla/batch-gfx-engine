import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data" / "batch_sample.json"
OUT = ROOT / "out"

COMPOSITION_MAP = {
    "thumbnail": "ThumbnailCard",
    "banner": "BannerCard",
}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    items = json.loads(DATA.read_text(encoding="utf-8"))
    for item in items:
        item_id = item["id"]
        comp_id = COMPOSITION_MAP[item["type"]]
        props = item["props"]
        temp_props = ROOT / f"temp_{item_id}.json"
        temp_props.write_text(json.dumps(props), encoding="utf-8")
        out_png = OUT / f"{item_id}.png"
        cmd = (
            f'npx remotion still src/index.ts {comp_id} "{out_png}" '
            f'--props="{temp_props}" --concurrency=1'
        )
        print(f"Rendering {item_id} -> {out_png}")
        try:
            subprocess.run(cmd, cwd=str(ROOT), shell=True, check=True)
        finally:
            temp_props.unlink(missing_ok=True)
    print("Done.")


if __name__ == "__main__":
    sys.exit(main())
