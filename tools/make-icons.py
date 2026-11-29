"""Draws the Roomwalk app icons: a room outline with four corner dots and a crosshair on a drafting grid.
Writes the web app icons to public/icons and the Android launcher layers to android/app/src/main/res.
Run: python3 tools/make-icons.py   (needs Pillow)"""
from PIL import Image, ImageDraw
import os

INK, CYAN, AMBER, WHITE = (10, 21, 34), (98, 211, 234), (255, 183, 77), (233, 241, 250)
ROOT = os.path.join(os.path.dirname(__file__), '..')
OUT = os.path.join(ROOT, 'public', 'icons')
ANDROID_RES = os.path.join(ROOT, 'android', 'app', 'src', 'main', 'res', 'drawable-nodpi')
os.makedirs(OUT, exist_ok=True)
S = 1024  # draw large, then shrink for clean edges


def shapes(d, scale, ink=INK + (255,), room=CYAN + (255,), dots=AMBER + (255,), cross=WHITE + (255,)):
    """The room outline, its four corner dots and the crosshair. The colours can be swapped for a one-colour version."""
    cx = cy = S / 2
    w, h = 520 * scale, 352 * scale
    x0, y0, x1, y1 = cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2
    lw = int(24 * scale)
    d.rectangle([x0, y0, x1, y1], outline=room, width=lw)
    r = int(40 * scale)
    for (x, y) in [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]:
        d.ellipse([x - r - 9, y - r - 9, x + r + 9, y + r + 9], fill=ink)  # a gap round each dot
        d.ellipse([x - r, y - r, x + r, y + r], fill=dots)
    cr = int(54 * scale)
    d.ellipse([cx - cr, cy - cr, cx + cr, cy + cr], outline=cross, width=int(11 * scale))
    for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        d.line([(cx + dx * cr * 0.55, cy + dy * cr * 0.55), (cx + dx * cr * 1.7, cy + dy * cr * 1.7)], fill=cross, width=int(11 * scale))


def art(scale=1.0, full_bleed=True, radius=0):
    """scale < 1 shrinks the artwork toward the centre (keeps it inside a maskable icon's safe zone)."""
    im = Image.new('RGB', (S, S), INK)
    d = ImageDraw.Draw(im, 'RGBA')  # 'RGBA' blends translucent colours instead of replacing pixels
    # drafting grid
    for i in range(0, S + 1, S // 8):
        d.line([(i, 0), (i, S)], fill=CYAN + (28,), width=3)
        d.line([(0, i), (S, i)], fill=CYAN + (28,), width=3)
    shapes(d, scale)
    if radius:
        mask = Image.new('L', (S, S), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, S - 1, S - 1], radius=radius, fill=255)
        out = Image.new('RGBA', (S, S), (0, 0, 0, 0))
        out.paste(im, (0, 0), mask)
        return out
    return im.convert('RGBA')


def android_layers():
    """Adaptive-icon layers: a 108dp canvas drawn at 4x (432 px), of which only the middle two thirds is always
    visible, whatever shape the launcher cuts. The background is a plain colour set in the resources."""
    clear = (0, 0, 0, 0)
    fg = Image.new('RGBA', (S, S), clear)
    shapes(ImageDraw.Draw(fg), 0.86, ink=INK + (255,))  # the gaps round the dots match the background colour
    # the same shapes as one flat colour for Android 13's themed icons (only the alpha is used); the gaps are see-through
    white = (255, 255, 255, 255)
    mono = Image.new('RGBA', (S, S), clear)
    shapes(ImageDraw.Draw(mono), 0.86, ink=clear, room=white, dots=white, cross=white)
    os.makedirs(ANDROID_RES, exist_ok=True)
    for name, im in (('ic_launcher_foreground.png', fg), ('ic_launcher_monochrome.png', mono)):
        im.resize((432, 432), Image.LANCZOS).save(os.path.join(ANDROID_RES, name), optimize=True)
        print('wrote android', name, 432)


def save(im, name, size):
    im.resize((size, size), Image.LANCZOS).save(os.path.join(OUT, name), optimize=True)
    print('wrote', name, size)

any_icon = art(1.0, radius=int(S * 0.2))
save(any_icon, 'icon-512.png', 512)
save(any_icon, 'icon-192.png', 192)
save(art(0.78), 'icon-maskable-512.png', 512)       # full bleed; artwork inside the central safe zone
save(art(0.9), 'apple-touch-icon.png', 180)          # iOS rounds the corners itself
android_layers()
