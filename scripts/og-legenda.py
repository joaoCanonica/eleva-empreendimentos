#!/usr/bin/env python3
"""Gera src/assets/og/legenda-render.png: a LEGENDA_RENDER (regra 3) em IBM Plex Mono, transparente,
para ser composta na imagem OG no build (src/pages/og/[slug].jpg.ts). Rode de novo se a legenda mudar.
Plex Mono é OFL: descomprimir o WOFF2 para TTF temporário é permitido (Gambetta/Switzer, ITF FFL, não).
Uso: python3 -I scripts/og-legenda.py   (precisa de pip install fonttools brotli pillow)"""
import io, re, sys
from pathlib import Path
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parent.parent
legal = (RAIZ / 'src/lib/legal.ts').read_text(encoding='utf-8')
m = re.search(r"LEGENDA_RENDER =\s*'([^']+)'", legal)
if not m:
    sys.exit('LEGENDA_RENDER não encontrada em src/lib/legal.ts')
texto = m.group(1)

f = TTFont(RAIZ / 'public/fonts/plex-mono-latin-400.woff2')
f.flavor = None
buf = io.BytesIO(); f.save(buf); buf.seek(0)
fonte = ImageFont.truetype(buf, 34)  # renderiza em 2x; o build reduz para metade

# Quebra em duas linhas na frase.
linhas = [texto[: texto.index('.') + 1], texto[texto.index('.') + 2 :]]
alt_linha = 46
larg = max(int(fonte.getlength(l)) for l in linhas) + 4
img = Image.new('RGBA', (larg, alt_linha * len(linhas)), (0, 0, 0, 0))
d = ImageDraw.Draw(img)
for i, l in enumerate(linhas):
    d.text((0, i * alt_linha), l, font=fonte, fill=(244, 243, 240, 255))
saida = RAIZ / 'src/assets/og/legenda-render.png'
img.save(saida, optimize=True)
print(f'{saida.relative_to(RAIZ)} {img.size}')
