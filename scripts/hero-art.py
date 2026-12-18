"""Builds the hero artwork from public/images/john.webp (needs Pillow).

john-halftone.webp the portrait as an ink dot screen on a transparent background
"""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

images = Path(__file__).resolve().parent.parent / 'public' / 'images'
photo = Image.open(images / 'john.webp').convert('RGB')
w, h = photo.size

# Backdrop = near-white pixels connected to the top or sides (the white shirt is not).
r, g, b = photo.split()
light = ImageChops.darker(ImageChops.darker(r, g), b).point(lambda v: 255 if v > 232 else 0)
for x in range(0, w, 8):
    if light.getpixel((x, 0)) == 255:
        ImageDraw.floodfill(light, (x, 0), 128)
for y in range(0, h, 8):
    for x in (0, w - 1):
        if light.getpixel((x, y)) == 255:
            ImageDraw.floodfill(light, (x, y), 128)
# The white collar touches the backdrop, so keep that area explicitly.
collar = [(0.34, 0.605), (0.66, 0.605), (0.685, 0.66), (0.66, 0.86), (0.34, 0.86), (0.315, 0.66)]
ImageDraw.Draw(light).polygon([(x * w, y * h) for x, y in collar], fill=255)
alpha = light.point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(0.8))

# Halftone: one dot per cell, larger where the photo is darker.
cell, scale, ss = 13, 1.5, 3
tone = ImageOps.autocontrast(photo.convert('L'), cutoff=1).filter(ImageFilter.UnsharpMask(radius=12, percent=140))
cols, rows = w // cell, h // cell
tones = tone.resize((cols, rows), Image.LANCZOS)
cover = alpha.resize((cols, rows), Image.BOX)
step = cell * scale * ss
dots = Image.new('L', (round(cols * step), round(rows * step)), 0)
draw = ImageDraw.Draw(dots)
for j in range(rows):
    for i in range(cols):
        if cover.getpixel((i, j)) < 120:
            continue
        dark = 1 - tones.getpixel((i, j)) / 255
        radius = step * (0.09 + 0.53 * dark ** 1.5)
        cx, cy = (i + 0.5) * step, (j + 0.5) * step
        draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=255)
dots = dots.resize((dots.width // ss, dots.height // ss), Image.LANCZOS)
halftone = Image.new('RGBA', dots.size, (20, 21, 19, 0))
halftone.putalpha(dots)
halftone.save(images / 'john-halftone.webp', quality=80, method=6)
print(halftone.size)
