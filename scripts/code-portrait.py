"""Builds a 'code portrait': the cut-out photo redrawn in monospace code characters.

Usage: python3 scripts/code-portrait.py <cut-out.png> public/images/alois-code-portrait.webp 150
Needs Pillow and NumPy. Input must be a transparent cut-out (background removed).
"""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
COLS = int(sys.argv[3]) if len(sys.argv) > 3 else 120
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"

src = Image.open(SRC).convert("RGBA")
W, H = 1440, 1800                       # output size (4:5), 1.5x the photo for crisp glyphs
cell_w = W / COLS
font = ImageFont.truetype(FONT, size=int(cell_w * 1.62))
ascent, descent = font.getmetrics()
cell_h = cell_w * 1.9                   # rows are taller than columns, like a terminal
ROWS = int(H / cell_h)

# Rank candidate code glyphs by how much "ink" they put down
glyphs = list(".,:;'-~=+*<>/\\|(){}[]01!?ix%#$&@")
def ink(ch):
    im = Image.new("L", (int(cell_w * 2), int(cell_h * 2)), 0)
    ImageDraw.Draw(im).text((0, 0), ch, font=font, fill=255)
    return np.asarray(im).mean()
ramp = sorted(glyphs, key=ink)

# Sharpen features (eyes, mouth, jaw) before sampling so they survive the drop to one glyph per cell
rgb_src = src.convert("RGB").filter(ImageFilter.UnsharpMask(radius=4, percent=80, threshold=3))
rgb_src.putalpha(src.getchannel("A"))
small = rgb_src.resize((COLS, ROWS), Image.LANCZOS)
a = np.asarray(small).astype(np.float32)
rgb, alpha = a[..., :3] / 255, a[..., 3] / 255
lum = rgb @ np.array([0.299, 0.587, 0.114])

# Where the face ends and the shirt begins: the first row where the subject spans most of the width
mask = alpha > 0.5
width_per_row = mask.sum(1) / COLS
neck = int(np.argmax(width_per_row > 0.62))
rows = np.arange(ROWS)[:, None] * np.ones((1, COLS))
face = mask & (rows < neck)
shirt = mask & (rows >= neck)

# Spread tones across the full ramp separately for face and shirt, so the face keeps its own
# contrast (dark skin on a dark page would otherwise vanish) and the shirt stays calmer.
def ranked(region, power, scale):
    vals = np.sort(lum[region])
    t = np.searchsorted(vals, lum) / max(1, len(vals) - 1)
    return np.clip(t, 0, 1) ** power * scale
tone = np.where(face, ranked(face, 0.72, 1.0), ranked(shirt, 1.0, 0.8))

# Detect the shirt's gold pattern (warm, saturated) to colour it mustard
mx, mn = rgb.max(-1), rgb.min(-1)
sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
# gold flowers: yellow (green close to red), not skin (red well above green); shirt rows only
gold = shirt & (sat > 0.24) & (g >= 0.79 * r) & (r >= b + 0.1) & (mx > 0.35)

MUSTARD = np.array([232, 178, 58])
LO, HI = np.array([92, 97, 106]), np.array([236, 234, 228])   # graphite grey -> chalk white

out = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(out)
for y in range(ROWS):
    for x in range(COLS):
        if alpha[y, x] < 0.5:
            continue
        t = tone[y, x]
        ch = ramp[min(len(ramp) - 1, int(t * (len(ramp) - 1) + 0.5))]
        if gold[y, x]:
            col = MUSTARD * (0.65 + 0.45 * t)
        else:
            col = LO + (HI - LO) * t
        col = tuple(int(c) for c in np.clip(col, 0, 255)) + (int(255 * min(1, alpha[y, x])),)
        d.text((x * cell_w, y * cell_h), ch, font=font, fill=col)

# A soft glow layer under the glyphs makes them read as lit characters, not flat print
glow = out.filter(ImageFilter.GaussianBlur(cell_w * 0.9))
glow.putalpha(glow.getchannel("A").point(lambda v: int(v * 0.45)))
final = Image.alpha_composite(glow, out).resize((960, 1200), Image.LANCZOS)
final.save(OUT, quality=90, method=6)
bg = Image.new("RGBA", final.size, (23, 26, 33, 255)); bg.alpha_composite(final)
bg.convert("RGB").save(OUT.replace(".webp", "-check.jpg"), quality=90)
print("cols", COLS, "rows", ROWS, "ramp", "".join(ramp))
