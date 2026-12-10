#!/usr/bin/env python3
"""News card builder — Arabhardware-style frame, Venchi branding.
Usage: build_card.py <bg_image> <out.png> <headline_spec.json>
headline_spec: {"lines": [{"text": "...", "color": "white|yellow|red", "underline": false}, ...]}
Arabic drawn directly in PIL (Raqm shapes it). Digits/Latin kept as separate runs inside the same line string is fine when drawn with a font that has both; we use Kufi Black for Arabic and DejaVu for Latin fallback segments drawn separately by caller if needed.
"""
import sys, json
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1080, 1350
RED = (237, 28, 36)
YELLOW = (255, 214, 0)
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)

KUFI_BLACK = __import__('os').environ.get('CARD_FONT', '/usr/share/fonts/truetype/noto/NotoKufiArabic-Black.ttf')
KUFI_BOLD = '/usr/share/fonts/truetype/noto/NotoKufiArabic-Bold.ttf'
DEJAVU_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'

def font(path, size):
    return ImageFont.truetype(path, size)

def fit_font(draw, text, path, max_w, start=120, min_s=40):
    s = start
    while s > min_s:
        f = font(path, s)
        if draw.textbbox((0, 0), text, font=f)[2] <= max_w:
            return f
        s -= 4
    return font(path, min_s)

def main():
    bg_path, out_path, spec_path = sys.argv[1], sys.argv[2], sys.argv[3]
    spec = json.load(open(spec_path))
    bg = Image.open(bg_path).convert('RGB')
    # cover-crop to 1080x1350
    scale = max(W / bg.width, H / bg.height)
    bg = bg.resize((int(bg.width * scale) + 1, int(bg.height * scale) + 1), Image.LANCZOS)
    x = (bg.width - W) // 2
    y = (bg.height - H) // 2
    img = bg.crop((x, y, x + W, y + H)).convert('RGBA')

    # bottom dark gradient for headline zone
    grad = Image.new('L', (1, 620))
    for i in range(620):
        grad.putpixel((0, i), int(235 * (i / 620) ** 1.4))
    grad = grad.resize((W, 620))
    black = Image.new('RGBA', (W, 620), (0, 0, 0, 255))
    img.paste(black, (0, H - 620), grad)
    # top shade for logo zone
    grad2 = Image.new('L', (1, 200))
    for i in range(200):
        grad2.putpixel((0, i), int(150 * (1 - i / 200)))
    grad2 = grad2.resize((W, 200))
    img.paste(Image.new('RGBA', (W, 200), (0, 0, 0, 255)), (0, 0), grad2)

    d = ImageDraw.Draw(img)

    # --- red angular frame accents (like reference) ---
    d.polygon([(0, 0), (W, 0), (W, 26), (300, 26), (270, 0)], fill=RED + (255,))  # top bar w/ notch
    d.rectangle([W - 60, 0, W, 60], fill=RED + (255,))  # top-right corner block
    d.rectangle([0, H - 26, 760, H], fill=RED + (255,))  # bottom bar
    d.rectangle([W - 60, H - 86, W, H - 26], fill=RED + (255,))  # bottom-right block

    # --- name plate top-left (stylish, replaces logo) ---
    d.rectangle([38, 40, 48, 128], fill=RED + (255,))
    d.text((66, 38), 'HESHAM', font=font(DEJAVU_BOLD, 44), fill=WHITE + (255,), stroke_width=2, stroke_fill=(0, 0, 0, 255))
    d.text((66, 84), 'KHALED', font=font(DEJAVU_BOLD, 44), fill=YELLOW + (255,), stroke_width=2, stroke_fill=(0, 0, 0, 255))

    # --- date chip top-right (Hesham 2026-12-03: date on every post, styled) ---
    date_text = spec.get('date')
    if date_text:
        df = font(KUFI_BOLD, 40)
        dtw = d.textbbox((0, 0), date_text, font=df)[2]
        pad_x, chip_y0, chip_h = 26, 78, 64
        chip_x1 = W - 38
        chip_x0 = chip_x1 - dtw - pad_x * 2
        d.rounded_rectangle([chip_x0, chip_y0, chip_x1, chip_y0 + chip_h], radius=14, fill=RED + (255,))
        d.text(((chip_x0 + chip_x1) // 2, chip_y0 + chip_h // 2), date_text, font=df, anchor='mm', fill=WHITE + (255,))

    # --- headline lines (bottom-up stack) ---
    lines = spec['lines']
    sizes = []
    fonts = []
    for ln in lines:
        f = fit_font(d, ln['text'], KUFI_BLACK, W - 90, start=ln.get('size', 118))
        fonts.append(f)
        sizes.append(f.size)
    line_h = [int(s * 1.28) for s in sizes]
    total_h = sum(line_h)
    y = H - 120 - total_h  # above bottom strip
    for ln, f, lh in zip(lines, fonts, line_h):
        text = ln['text']
        tw = d.textbbox((0, 0), text, font=f)[2]
        x = (W - tw) // 2
        if ln.get('underline'):
            d.rectangle([x - 14, y + lh - 16, x + tw + 14, y + lh + 2], fill=RED + (255,))
        color = {'white': WHITE, 'yellow': YELLOW, 'red': RED}[ln.get('color', 'white')]
        d.text((x, y), text, font=f, fill=color + (255,), stroke_width=5, stroke_fill=(0, 0, 0, 255))
        y += lh

    # --- bottom brand strip: dotted line + name + whatsapp ---
    sy = H - 88
    for i in range(14):
        cx = 40 + i * 34
        d.rectangle([cx, sy, cx + 14, sy + 8], fill=RED + (255,))
    d.polygon([(560, sy - 2), (572, sy + 4), (560, sy + 10), (548, sy + 4)], outline=RED + (255,), width=3)
    strip = 'WhatsApp: 01055585497'
    fs = font(DEJAVU_BOLD, 30)
    tw = d.textbbox((0, 0), strip, font=fs)[2]
    d.rounded_rectangle([(W - tw) // 2 - 18, sy + 18, (W + tw) // 2 + 18, sy + 62], radius=10, outline=RED + (255,), width=3)
    d.text((W // 2, sy + 40), strip, font=fs, anchor='mm', fill=WHITE + (255,))

    img.convert('RGB').save(out_path, quality=92)
    print('saved', out_path)

if __name__ == '__main__':
    main()
