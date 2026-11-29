"""Draws the Roomwalk app icons: a room outline with four numbered-corner dots and a crosshair on a drafting grid.
Run: python3 tools/make-icons.py   (needs Pillow)"""
from PIL import Image, ImageDraw
import os

INK, CYAN, AMBER, WHITE = (10, 21, 34), (98, 211, 234), (255, 183, 77), (233, 241, 250)
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'icons')
os.makedirs(OUT, exist_ok=True)
S = 1024  # draw large, then shrink for clean edges


def art(scale=1.0, full_bleed=True, radius=0):
    """scale < 1 shrinks the artwork toward the centre (keeps it inside a maskable icon's safe zone)."""
    im = Image.new('RGB', (S, S), INK)
    d = ImageDraw.Draw(im, 'RGBA')  # 'RGBA' blends translucent colours instead of replacing pixels
    # drafting grid
    for i in range(0, S + 1, S // 8):
        d.line([(i, 0), (i, S)], fill=CYAN + (28,), width=3)
        d.line([(0, i), (S, i)], fill=CYAN + (28,), width=3)
    cx = cy = S / 2
    w, h = 520 * scale, 352 * scale
    x0, y0, x1, y1 = cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2
    lw = int(24 * scale)
    d.rectangle([x0, y0, x1, y1], outline=CYAN + (255,), width=lw)
    r = int(40 * scale)
    for (x, y) in [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]:
        d.ellipse([x - r - 9, y - r - 9, x + r + 9, y + r + 9], fill=INK + (255,))
        d.ellipse([x - r, y - r, x + r, y + r], fill=AMBER + (255,))
    # crosshair at the photo spot
    cr = int(54 * scale)
    d.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], outline=WHITE + (255,), width=int(11 * scale))
    for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        d.line([(cx + dx * cr * 0.55, cy + dy * cr * 0.55), (cx + dx * cr * 1.7, cy + dy * cr * 1.7)], fill=WHITE + (255,), width=int(11 * scale))
    if radius:
        mask = Image.new('L', (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=radius, fill=255)
        out = Image.new('RGBA', (S, S), (0, 0, 0, 0))
        out.paste(im, (0, 0), mask)
        return out
    return im.convert('RGBA')


def save(im, name, size):
    im.resize((size, size), Image.LANCZOS).save(os.path.join(OUT, name), optimize=True)
    print('wrote', name, size)

any_icon = art(1.0, radius=int(S * 0.2))
save(any_icon, 'icon-512.png', 512)
save(any_icon, 'icon-192.png', 192)
save(art(0.78), 'icon-maskable-512.png', 512)       # full bleed; artwork inside the central safe zone
save(art(0.9), 'apple-touch-icon.png', 180)          # iOS rounds the corners itself
