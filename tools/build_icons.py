#!/usr/bin/env python3
"""Gera os ícones e logos do Fit Building a partir de tools/brand/logo-fit-building.png.
Uso: python3 tools/build_icons.py   (determinístico; precisa de Pillow e numpy)"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'tools' / 'brand' / 'logo-fit-building.png'
ICONS = ROOT / 'icons'
ICONS.mkdir(exist_ok=True)

src = Image.open(SRC).convert('RGB')
arr = np.asarray(src).astype(int)
bright = arr.max(2) > 40
INNER = (120, 1135)  # dentro da moldura azul


def bbox(y0, y1):
    sub = bright[y0:y1, INNER[0]:INNER[1]]
    ys = np.where(sub.any(1))[0] + y0
    xs = np.where(sub.any(0))[0] + INNER[0]
    return xs.min(), ys.min(), xs.max() + 1, ys.max() + 1


# Faixas medidas: marca (F + halteres), wordmark e traço azul
def rows_groups():
    sub = bright[INNER[0]:INNER[1], INNER[0]:INNER[1]]
    rows = np.where(sub.any(1))[0] + INNER[0]
    groups, s, p = [], rows[0], rows[0]
    for r in rows[1:]:
        if r - p > 6:
            groups.append((s, p + 1)); s = r
        p = r
    groups.append((s, p + 1))
    return groups

# o primeiro e o último grupo são o brilho da moldura; os do meio são marca, wordmark e traço
g = [x for x in rows_groups() if 200 < x[0] < 1000]
assert len(g) == 3, g
MARK = bbox(*g[0]); WORD = bbox(*g[1]); LINE = bbox(*g[2])
ALL = (min(MARK[0], WORD[0], LINE[0]), MARK[1], max(MARK[2], WORD[2], LINE[2]), LINE[3])


def with_alpha(box):
    c = src.crop(box)
    a = np.asarray(c).astype(float)
    mx = a.max(2)
    alpha = np.clip((mx - 12) * 255 / 60, 0, 255).astype(np.uint8)
    out = np.dstack([np.asarray(c), alpha])
    return Image.fromarray(out, 'RGBA')


def glow_bg(size):
    y, x = np.mgrid[0:size, 0:size]
    d = np.sqrt((x - size / 2) ** 2 + (y - size / 2) ** 2) / (size * 0.62)
    t = np.clip(1 - d, 0, 1) ** 1.6
    c0 = np.array([6, 22, 42]); c1 = np.array([0, 0, 0])
    img = (c1 + (c0 - c1) * t[..., None]).astype(np.uint8)
    return Image.fromarray(img, 'RGB').convert('RGBA')


def place(base, art, width, cy_ratio=0.5):
    h = round(art.height * width / art.width)
    a = art.resize((width, h), Image.LANCZOS)
    base.alpha_composite(a, ((base.width - width) // 2, round(base.height * cy_ratio - h / 2)))


def icon(size, full):
    s = size * 4  # desenha grande e reduz, para bordas suaves
    base = glow_bg(s)
    if full:
        art = with_alpha(ALL); w = round(s * 0.84)
    else:
        art = with_alpha(MARK); w = round(s * 0.62)
    place(base, art, w)
    return base.resize((size, size), Image.LANCZOS).convert('RGB')


icon(512, True).save(ICONS / 'icon-512-v2.png', optimize=True)
icon(192, True).save(ICONS / 'icon-192-v2.png', optimize=True)
icon(180, True).save(ICONS / 'apple-touch-icon-v2.png', optimize=True)
icon(512, False).save(ICONS / 'icon-maskable-512-v2.png', optimize=True)
# favicon: só a marca, um pouco maior para ler em 32 px
fav = glow_bg(128); place(fav, with_alpha(MARK), 118)
fav.resize((32, 32), Image.LANCZOS).convert('RGB').save(ICONS / 'favicon-32-v2.png', optimize=True)

# Recortes transparentes para dentro do app
def scale_h(img, h):
    return img.resize((round(img.width * h / img.height), h), Image.LANCZOS)

mark, word = with_alpha(MARK), with_alpha(WORD)
scale_h(mark, 96).save(ICONS / 'brand-mark.png', optimize=True)
scale_h(word, 48).save(ICONS / 'brand-word.png', optimize=True)
# lockup horizontal (marca + wordmark), 84 px de altura = 3x os 28 px do topo
H = 84; m = scale_h(mark, H); w = scale_h(word, 40); gap = 18
lock = Image.new('RGBA', (m.width + gap + w.width, H), (0, 0, 0, 0))
lock.alpha_composite(m, (0, 0)); lock.alpha_composite(w, (m.width + gap, (H - w.height) // 2 + 2))
lock.save(ICONS / 'brand-lockup.png', optimize=True)
# empilhado (login): marca + wordmark + traço
full = with_alpha(ALL); full.resize((480, round(full.height * 480 / full.width)), Image.LANCZOS).save(ICONS / 'brand-full.png', optimize=True)

# Prévia do maskable com o círculo seguro de 80%
prev = Image.open(ICONS / 'icon-maskable-512-v2.png').convert('RGBA')
mask = Image.new('L', prev.size, 0); ImageDraw.Draw(mask).ellipse((51, 51, 461, 461), fill=255)
bg = Image.new('RGBA', prev.size, (60, 70, 85, 255)); bg.paste(prev, (0, 0), mask)
bg.convert('RGB').save(ROOT / 'tools' / 'brand' / 'maskable-preview.png', optimize=True)
print('ok', MARK, WORD, LINE)
