# ELEVA · MAPA DE MÍDIA — repositório `joaoCanonica/eleva-empreendimentos`

> WAXLO · 18/12/2026 · versão do repo lida: commit inicial (31 arquivos soltos na raiz, 263 MB)
> Legenda de qualidade: **A** = serve até desktop grande · **B** = serve no mobile e em blocos médios · **C** = só provisório, pedir original

---

## 1. Achados novos que vieram das mídias (atualizam a investigação)

1. **Logo em resolução boa existe:** está na abertura do vídeo `principal e fixado.mp4` (logo com 566 px). Foi a base da vetorização, junto com o `logo.jpg` (150 px). O logo tem **™** junto ao símbolo.
2. **O carrossel de 6 imagens do Instagram é uma fachada só.** É uma grade 3×2 que, montada, vira um **render frontal de 4050 × 3376 px**. Já montei: `fachada/fachada-frontal-crepusculo-master.jpg`. É o melhor ativo do repositório e vira o **hero / a entrada "A Cota"**.
3. **Prédio confirmado pelos renders:** térreo com garagem em pilotis e portaria, mais **3 pavimentos-tipo** com 3 apartamentos por andar e platibanda com caixa d'água. Isso dá **9 unidades** (provável; confirmar com a Eleva se não há cobertura ou unidade diferenciada).
4. **Planta do pavimento-tipo (vídeo principal, versão atual):** 3 apartamentos por andar (AP Tipo 01 de frente, AP Tipo 02 e 03 espelhados ao fundo), escada + elevador no núcleo. As áreas dos ambientes foram lidas no vídeo em 720p e **precisam ser confirmadas**:
   - **Tipo 01:** sala TV/jantar ~16,16 m² · cozinha ~10,00 m² · suíte ~16 m² · suíte ~15,56 m² · dormitório · 2 BWC (~6,00 e ~5,88 m²) · lavação ~4,64 m². São 2 suítes + 1 dormitório, o que bate com os anúncios.
   - **Tipos 02/03:** sala TV/jantar/cozinha integradas ~33,21 m² · suíte ~14,20 m² · dormitório ~11,40 m² · BWC ~4,05 m² · BWC ~3,42 m² · lavação ~3,06 m².
5. **CONFLITO de planta:** o vídeo de lançamento (`…AQN3Vm…mp4`) mostra **outra planta** do pavimento-tipo, com distribuição diferente. Ou o projeto mudou, ou uma das duas é estudo. **Usar só a do vídeo principal**, e só depois de confirmar.
6. **Render assinado "STEEX"** no fim do vídeo principal, provavelmente o estúdio de renders. Pedir os **arquivos originais em alta** (os renders internos só existem como frames de vídeo de 720 × 1280).
7. **Pessoas nos vídeos:** uma apresentadora de capacete em vários vídeos de obra, um homem nos vídeos de alvenaria/vigotas, a equipe da HIT Imóveis no reel de collab, operários e crianças nos renders (estes são CGI). **Não usar rosto de pessoa real no site sem autorização de imagem por escrito.** Nos frames escolhidos abaixo, as pessoas reais aparecem só em `obra-leitura-projeto*.jpg` (marcados como "autorização").
8. **Ituporanga em vídeo:** pôr do sol com o rio e a ponte vermelha, e o monumento da cruz iluminada. São ótimos para a seção Localização. **Confirmar se as imagens da cidade são próprias da Eleva** ou de banco/drone de terceiros.
9. **Mapa animado** no vídeo de lançamento com pontos próximos. Os nomes estão ilegíveis em 720p (um parece "Colégio Nossa Senhora de Lourdes…", outro "Clínica Veterinária…"). **Pedir a lista oficial de pontos e distâncias.** O site não inventa distâncias.

---

## 2. Inventário: arquivo bruto → destino

### Imagens (10)
| # | Arquivo original | Tamanho | O que é | Qualidade | Destino no site |
|---|---|---|---|---|---|
| I1–I6 | `SaveClip.App_612537619…`, `613111813…`, `613598440…`, `613635615…`, `615340346…`, `615453817…` | 1350×1688 cada | Carrossel em grade 3×2 (linha 1: 613635615, 612537619, 615340346 · linha 2: 615453817, 613111813, 613598440) | **A** (montado) | `fachada/fachada-frontal-crepusculo-master.jpg` (4050×3376) → hero / entrada "A Cota" |
| I7 | `SaveClip.App_634424361…` | 1440×1800 | Portaria com letreiro "Essenza Residence" dourado em parede de concreto | **A** | `fachada/portaria-letreiro-alta.jpg` → bloco Manifesto / "Chegada" |
| I8 | `SaveClip.App_636994627…` | 1440×1800 | Fachada em perspectiva ao entardecer | **A** | `fachada/fachada-perspectiva-crepusculo.jpg` → página do empreendimento (abertura) e OG image |
| I9 | `SaveClip.App_639716573…` | 1080×608 | Base da fachada, rua com paver | **B** | `fachada/fachada-rua-panoramica.jpg` → faixa de transição |
| I10 | `SaveClip.App_696689149…` | 1329×1338 | Hall do elevador **com texto queimado** | **C** | `renders/hall-elevador-post-com-texto.jpg`: **não usar no site** (tem texto); usar o frame limpo |
| — | `logo.jpg` | 150×150 | Logo | **C** | substituído pelos SVG em `brand/` |

### Vídeos (9)
| # | Arquivo original | Duração | Conteúdo | Uso |
|---|---|---|---|---|
| V1 | `SaveClip.App_AQMI2Z0…` | 55 s | Drone de Ituporanga pela avenida até o terreno, com o prédio composto no final + logo | `video/drone-chegada-essenza.mp4` (loop de 9 s, 540p, 0,6 MB) → seção Localização. Stills: `cidade/drone-avenida-ituporanga.jpg`, `cidade/drone-ituporanga-ate-essenza.jpg` |
| V2 | `SaveClip.App_AQMwVW…` | 90 s | Entrevista na obra (alvenaria), legenda queimada | Não usar no site (legenda + pessoas). Pode virar link para o Instagram |
| V3 | `SaveClip.App_AQN1gv…` | 51 s | Collab HIT Imóveis, visita à obra | Não usar (terceiros). Citar a parceria só se autorizado |
| V4 | `SaveClip.App_AQN3Vm…` | 58 s | Lançamento: mapa animado, renders, **planta antiga** e maquete | `cidade/mapa-localizacao-pontos.jpg` (referência), `plantas/pavimento-tipo-v1-lancamento.jpg` (**só referência, CONFLITO**) |
| V5 | `SaveClip.App_AQOEbI…` | 47 s | Concretagem de laje (drone + apresentadora) | `video/obra-laje-loop.mp4` (7 s, 0,9 MB). Stills: `obra/laje-drone-bomba.jpg`, `obra/laje-concretagem-equipe.jpg` |
| V6 | `SaveClip.App_AQOqwq…` | 52 s | Primeira laje (apresentadora, bomba) | Still: `obra/concreto-caminhao-detalhe.jpg` |
| V7 | `SaveClip.App_AQPkIo…` | 52 s | Vigotas chegando, leitura de projeto | Stills: `obra/vigotas-formas-pavimento.jpg`, `obra/obra-leitura-projeto*.jpg` (**autorização de imagem**) |
| V8 | `principal e fixado.mp4` | 94 s | **Filme oficial:** logo, cidade, fachada, portaria, hall, elevador, living, suíte, gourmet, kids, planta, aérea | `video/essenza-filme-oficial.mp4` (7,4 MB, só abre ao clicar). Fonte da maior parte dos renders internos (ver §3) |
| V9 | `snapinsta-1797616522037.mp4` | 43 s | Fundação: escavação, formas, concretagem de sapatas | `video/obra-fundacao-loop.mp4` (8 s, 1,1 MB). Stills: `obra/fundacao-*.jpg` |

---

## 3. Kit pronto (`eleva-repo-kit.zip`) — estrutura

```
brand/                      ← masters do logo (não vão para public)
  eleva-logo.svg · eleva-logo-sem-tm.svg · eleva-logo-mono.svg · eleva-logo-negativo.svg
  eleva-horizontal.svg · eleva-horizontal-mono.svg · eleva-horizontal-negativo.svg
  eleva-simbolo.svg · eleva-simbolo-mono.svg · eleva-simbolo-negativo.svg · favicon.svg
  essenza-assinatura.svg · essenza-assinatura-negativo.svg · essenza-assinatura-dourado.svg
  eleva-logo-comparacao.png
public/
  favicon.svg · apple-touch-icon.png · icon-512.png
  media/
    brand/      (cópias usadas pelo site)
    fachada/    fachada-frontal-crepusculo-master.jpg (A) · fachada-perspectiva-crepusculo.jpg (A) · portaria-letreiro-alta.jpg (A)
                fachada-rua-panoramica.jpg (B) · perspectiva-rua.jpg (B) · aerea-render-lateral.jpg (B)
                portaria-letreiro-essenza.jpg (B) · detalhe-pele-de-vidro.jpg (B)
    renders/    hall-entrada · hall-elevador · circulacao-interna · living-integrado · suite · detalhe-decoracao
                salao-de-festas-gourmet · espaco-kids   (todos B: frames 720×1280 do filme; PEDIR ORIGINAIS)
    plantas/    pavimento-tipo-v2-principal.jpg (B, usar) · pavimento-tipo-v1-lancamento.jpg (só referência)
    cidade/     ituporanga-por-do-sol · ituporanga-monumento-cruz · drone-avenida-ituporanga · drone-ituporanga-ate-essenza · mapa-localizacao-pontos
    obra/       fundacao-escavacao · fundacao-formas-sapata · fundacao-concretagem-sapata(-2) · vigotas-formas-pavimento
                laje-drone-bomba · laje-concretagem-equipe · concreto-caminhao-detalhe · obra-leitura-projeto(-2) [autorização]
    video/      drone-chegada-essenza.mp4 · obra-laje-loop.mp4 · obra-fundacao-loop.mp4 · essenza-filme-oficial.mp4 (+ -poster.jpg de cada)
organizar-repo.sh           ← move os brutos para _brutos/ com nomes legíveis e copia o kit
ELEVA_MAPA_MIDIA.md · ELEVA_PACOTE_PROMPTS_CODE.md
```
O pipeline do Astro gera AVIF/WebP responsivos a partir desses JPG. **Não subir os brutos para o build**: eles ficam em `_brutos/`, no `.gitignore` do deploy, ou fora do repo se o peso incomodar (263 MB).

### Calibragem da fachada master (para a entrada "A Cota")
Medido no `fachada-frontal-crepusculo-master.jpg` (porcentagem da altura da imagem, de cima para baixo). Os valores são o ponto de partida; o Code ajusta olhando a captura.
| Linha | y (%) |
|---|---|
| Topo da platibanda | ~13,5 |
| Laje de cobertura (beiral) | ~22,0 |
| Laje 3º → 2º pavimento | ~40,3 |
| Laje 2º → 1º pavimento | ~59,3 |
| Marquise / topo do térreo | ~77–80,6 |
| Calçada | ~100 |

---

## 4. Logo vetorizado — notas técnicas
- **Símbolo:** reconstruído em grade a partir das medidas do frame de 566 px. Traço de 17,5 em uma caixa de 208 × 176, formado por dois "pentes" encaixados. Mantive as irregularidades do original (o vão entre a 4ª e a 5ª haste é um pouco maior), porque é a marca deles e não cabe à WAXLO "corrigir".
- **ELEVA:** Archivo variável (largura 95, peso 700), convertida em curvas, letra a letra nas posições medidas. Sobreposição com o original: IoU 0,87; a diferença está no antisserrilhado do vídeo e nas pontas do V/A.
- **EMPREENDIMENTOS:** Archivo 300, espaçamento distribuído na mesma largura do original.
- **Cores (aproximadas a partir de JPG/vídeo):** azul do símbolo `#1E327A` · navy do nome `#030B27` · cinza-azulado do subtítulo `#4B4F68`. **Pedir o arquivo original/manual da marca para confirmar as cores** (Pantone/CMYK se houver).
- **Essenza Residence:** a assinatura cursiva foi vetorizada por traço (potrace) a partir do frame de 616 px do filme. Serve para web e impressão média. Para letreiro ou impressão grande, pedir o arquivo da fonte ou o vetor original.
- Tudo está em curvas (não depende de fonte instalada) e sem `<text>`.

---

## 5. Pendências de mídia (somar à lista da investigação)
1. **Renders originais em alta** (estúdio STEEX?): hall, elevador, circulação, living, suíte, gourmet, kids, aérea. Hoje só temos frames de 720 × 1280.
2. **Planta oficial** em alta (PDF/PNG) de cada tipologia + térreo/garagem, com quadro de áreas. Resolve o CONFLITO v1 × v2.
3. **Manual/arquivo original da marca** (cores exatas).
4. **Autorização de imagem** da apresentadora e da equipe que aparecem na obra, se quiserem gente real no site.
5. **Origem das imagens de Ituporanga** (pôr do sol, cruz, drone): são próprias? Podemos usar?
6. **Lista oficial dos pontos do mapa** (nome + distância).
