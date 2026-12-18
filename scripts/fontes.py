#!/usr/bin/env python3
"""
Pipeline de fontes self-hosted (rodar uma vez, resultado commitado):
  1. Baixa Gambetta e Switzer (variáveis) do Fontshare — ITF Free Font License.
  2. Copia os WOFF2 OFICIAIS do zip SEM ALTERAÇÃO. A ITF FFL (§ restrições) proíbe
     subset, conversão de formato e qualquer modificação: nunca rodar pyftsubset nelas.
     (IBM Plex Mono é OFL: os subsets latin/latin-ext vêm prontos do @fontsource.)
  3. Copia a licença para public/fonts/LICENSES/.
  4. Calcula métricas de fallback (size-adjust/ascent/descent/line-gap) contra
     Times New Roman / Arial / Courier New (via Liberation, métrica-compatível)
     e escreve src/styles/fontes.css.
Uso: python3 -I scripts/fontes.py            (precisa de api.fontshare.com)
     python3 -I scripts/fontes.py --offline  (só regenera o CSS com o que já está em public/fonts)
Requer: pip install fonttools brotli
"""
import io, os, sys, zipfile, urllib.request, pathlib, re
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'fonts'
LIC = OUT / 'LICENSES'
CSS = ROOT / 'src' / 'styles' / 'fontes.css'

LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD'
LATIN_EXT = 'U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'
SUBSETS = {'latin': LATIN, 'latin-ext': LATIN_EXT}

FONTSHARE = {
  # slug: (família CSS, arquivo variável no zip, faixa de peso)
  'gambetta': ('Gambetta', 'Gambetta-Variable', '300 700'),
  'switzer': ('Switzer', 'Switzer-Variable', '100 900'),
}
FALLBACK = {  # família → (fonte local CSS, arquivo de métrica equivalente)
  'Gambetta': ("local('Times New Roman'), local('Times'), local('Liberation Serif')", '/usr/share/fonts/truetype/liberation/LiberationSerif-Regular.ttf', 'serif'),
  'Switzer': ("local('Arial'), local('Helvetica'), local('Liberation Sans')", '/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf', 'sans-serif'),
  'IBM Plex Mono': ("local('Courier New'), local('Courier'), local('Liberation Mono')", '/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf', 'monospace'),
}
AMOSTRA = 'Essenza Residence Rua Canadá 524 Jardim América Ituporanga apartamentos por andar pavimento +0,00 área privativa aproximada'


def baixar(slug):
  url = f'https://api.fontshare.com/v2/fonts/download/{slug}'
  req = urllib.request.Request(url, headers={'User-Agent': 'font-pipeline'})
  with urllib.request.urlopen(req, timeout=60) as r:
    return zipfile.ZipFile(io.BytesIO(r.read()))


def largura_media(font):
  cmap = font.getBestCmap(); hmtx = font['hmtx']
  ws = [hmtx[cmap[ord(c)]][0] for c in AMOSTRA if ord(c) in cmap]
  return sum(ws) / len(ws) / font['head'].unitsPerEm


def metricas(path):
  f = TTFont(path)
  upm = f['head'].unitsPerEm
  os2 = f['OS/2']; hhea = f['hhea']
  usa_typo = bool(os2.fsSelection & (1 << 7))
  asc, desc, gap = (os2.sTypoAscender, os2.sTypoDescender, os2.sTypoLineGap) if usa_typo else (hhea.ascent, hhea.descent, hhea.lineGap)
  return dict(asc=asc / upm, desc=abs(desc) / upm, gap=gap / upm, w=largura_media(f))


def bloco_fallback(familia, arquivo_ref):
  local, metr_path, _ = FALLBACK[familia]
  alvo = metricas(arquivo_ref); base = metricas(metr_path)
  sa = alvo['w'] / base['w']
  return (f"@font-face {{\n  font-family: '{familia} fallback';\n  src: {local};\n"
          f"  size-adjust: {sa*100:.2f}%;\n  ascent-override: {alvo['asc']/sa*100:.2f}%;\n"
          f"  descent-override: {alvo['desc']/sa*100:.2f}%;\n  line-gap-override: {alvo['gap']/sa*100:.2f}%;\n}}\n")


def face(familia, arquivo, peso, unicode_range, estilo='normal'):
  ur = f"  unicode-range: {unicode_range};\n" if unicode_range else ''
  return (f"@font-face {{\n  font-family: '{familia}';\n  src: url('/fonts/{arquivo}') format('woff2');\n"
          f"  font-weight: {peso};\n  font-style: {estilo};\n  font-display: swap;\n{ur}}}\n")


def main():
  OUT.mkdir(parents=True, exist_ok=True); LIC.mkdir(parents=True, exist_ok=True)
  if '--offline' not in sys.argv:
    for slug, (fam, nome, _) in FONTSHARE.items():
      z = baixar(slug)
      nomes = z.namelist()
      var = next((n for n in nomes if n.endswith(f'/WEB/fonts/{nome}.woff2')), None)
      if not var:
        sys.exit(f'{slug}: WEB/fonts/{nome}.woff2 não encontrado no zip: {nomes}')
      (OUT / f'{nome}.woff2').write_bytes(z.read(var))  # byte a byte, sem modificação
      lic = next((n for n in nomes if re.search(r'(licen[cs]e|FFL|EULA).*\.(txt|pdf|md)$', n, re.I)), None)
      if lic:
        ext = lic.rsplit('.', 1)[1]
        (LIC / f'{fam}-ITF-FFL.{ext}').write_bytes(z.read(lic))
      print(f'✓ {fam}: {var}' + (f' · licença {lic}' if lic else ' · ⚠ licença não encontrada no zip'))

  css = ['/* GERADO por scripts/fontes.py — não editar à mão. */\n']
  for slug, (fam, nome, peso) in FONTSHARE.items():
    arq = OUT / f'{nome}.woff2'
    if not arq.exists():
      css.append(f'/* {fam}: arquivo ausente em public/fonts — rode scripts/fontes.py (precisa de api.fontshare.com). */\n')
      continue
    # Arquivo oficial inteiro (sem unicode-range: não há subset).
    css.append(face(fam, f'{nome}.woff2', peso, None))
    css.append(bloco_fallback(fam, arq))
  for sub, rng in SUBSETS.items():
    for w in (400, 500):
      css.append(face('IBM Plex Mono', f'plex-mono-{sub}-{w}.woff2', w, rng))
  css.append(bloco_fallback('IBM Plex Mono', OUT / 'plex-mono-latin-400.woff2'))
  CSS.write_text('\n'.join(css))
  print(f'✓ {CSS.relative_to(ROOT)}')


if __name__ == '__main__':
  main()
