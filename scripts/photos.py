# Shrinks the full-size photos in Assets/ into web-sized WebP files in site/assets/.
# Run from the project folder:  python scripts/photos.py   (needs: pip install pillow)
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "Assets"
OUT = ROOT / "site" / "assets"

# original file name -> name used on the site
ROOMS = {
    "Couple Room.jpg": "couple-room",
    "Family Room.jpg": "family-room",
    "Group Room.jpg": "group-room",
    "DORM.jpg": "dorm",
}
GALLERY = {
    "DJI_20261219175404_0002_D-HDR.jpg": "cottages-aerial",
    "DJI_20261219175921_0020_D-HDR.jpg": "cottages-pool-deck",
    "DJI_20261219195058_0059_D-HDR.jpg": "cottages-night-lights",
    "DSC05098-HDR.jpg": "cottages-night-deck",
    "DJI_20261219175708_0011_D-HDR.jpg": "pool-aerial",
    "DJI_20261219180116_0029_D-HDR.jpg": "pool-sign",
    "DSC05044-HDR.jpg": "pool-dusk",
    "DSC05086-HDR.jpg": "dining-hall",
    "DSC05092-HDR.jpg": "dining-terrace",
    "DSC05059-HDR.jpg": "archery-deck",
    "DSC05066-HDR.jpg": "fountain-pond",
    "DSC05161-HDR.jpg": "mist-tree-night",
    "DJI_20261219194614_0030_D-HDR.jpg": "resort-night-aerial",
}


def convert(folder, names, widths):
    out = OUT / folder.lower()
    out.mkdir(parents=True, exist_ok=True)
    for original, name in names.items():
        image = ImageOps.exif_transpose(Image.open(SRC / folder / original)).convert("RGB")
        for width in widths:
            height = round(image.height * width / image.width)
            target = out / f"{name}-{width}.webp"
            image.resize((width, height), Image.LANCZOS).save(target, "WEBP", quality=76, method=6)
            print(f"{target.relative_to(ROOT)}  {target.stat().st_size // 1024} KB")


convert("Rooms", ROOMS, [640, 1280])
convert("Gallery", GALLERY, [640, 1280, 1920])
