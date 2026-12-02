"""Resize + compress hotel photos into responsive WebP files.
Reads  images-original/<file>   writes  public/images/<name>-<width>.webp
Also writes image-manifest.json (widths per photo) and image-sizes.json (width/height of the largest size).
Run:  python3 scripts/optimize-images.py   (needs: pip install pillow)
Add a new photo = drop it in images-original/, add a line to MAP, re-run, then use its short name in site.js.
Photos are never scaled up: if the source is smaller than a target width, its native width is used instead."""
from PIL import Image, ImageOps
import json, os

SRC, OUT = "images-original", "public/images"
WIDTHS = [480, 960, 1600]
MAP = {  # short name : original file
    "hotel-night": "hotel-night.jpeg",
    "hotel-dusk": "hotel-dusk.jpeg",
    "reception": "reception.jpeg",
    "lift": "lift.jpeg",
    "corridor": "corridor.jpeg",
    "sitting-area": "sitting-area.jpeg",
    "single-1": "single-room.jpeg",
    "standard-1": "standard-room.jpeg",
    "standard-2": "standard-room-2.jpeg",
    "suite-1": "suite-lounge.jpeg",
    "suite-2": "suite-twin-wide.jpeg",
    "bath-shower": "bath-shower.jpeg",
    "bath-toilet": "bath-toilet.jpeg",
}

manifest, sizes = {}, {}
for name, f in MAP.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f))).convert("RGB")
    widths = [w for w in WIDTHS if w <= im.width]
    if im.width not in widths:
        widths.append(im.width)  # keep native size
    manifest[name] = sorted(widths)
    sizes[name] = [im.width, im.height]
    for w in widths:
        r = im if w == im.width else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
        r.save(f"{OUT}/{name}-{w}.webp", "WEBP", quality=80, method=6)
json.dump(manifest, open("image-manifest.json", "w"), indent=1)
json.dump(sizes, open("image-sizes.json", "w"), indent=1)
print("done")
