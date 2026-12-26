# AGENTS.md — Eleva Empreendimentos (WAXLO)

## Contexto (fonte: docs/ELEVA_PACOTE_PROMPTS_CODE.md)

```
PROJETO: site ultra premium da Eleva Empreendimentos LTDA (CNPJ 61.764.942/0001-30), incorporadora com
sede em Aurora/SC (Comunidade Nova Itália, 4405, CEP 89186-000). Primeiro empreendimento: ESSENZA RESIDENCE,
Rua Canadá, 524 — Jardim América, Ituporanga/SC, CEP 88400-000. O site nasce preparado para N empreendimentos.

AGÊNCIA: WAXLO. Idioma pt-BR. Tom: sóbrio, arquitetônico, frases curtas, nada de superlativo
("o melhor", "único", "garantido"), nada de "sonho da casa própria", nada de emoji.

REGRAS INEGOCIÁVEIS
1. Nunca inventar dado. O que não está em src/config/*.ts como "confirmado" não aparece no site.
   Status possíveis: confirmado | opcional | aviso | bloqueante. O build FALHA com bloqueante em produção.
2. Lei 4.591/64 art. 32 §3º: toda página que anuncia o Essenza mostra o registro da incorporação + o cartório:
   "Incorporação registrada sob R-12-33.449, matrícula 33.449, no {cartorio}." Cartório CONFIRMADO em 2026-12-26:
   Ofício de Registro de Imóveis de Ituporanga/SC. Sem cartório confirmado → build de produção falha.
3. Renders: legenda "Imagens meramente ilustrativas. Mobiliário, decoração e paisagismo não fazem parte do
   contrato." em toda imagem de render/decorado. Especificações: "conforme memorial descritivo".
4. Preço: desligado por padrão (MOSTRAR_PRECOS=false). Se ligado: valor + data da tabela + condições +
   "sujeito a disponibilidade e alteração".
5. Áreas: sempre "área privativa aproximada" até o quadro NBR 12.721 chegar.
6. Sem AggregateRating, sem depoimento inventado, sem contador falso ("restam 2 unidades").
7. Rosto de pessoa real só com autorização registrada em media.manifest.json (campo autorizacao: true).
8. Domínio elevaempreendimentos.com.br e o DDD (16) são de OUTRA empresa (Jaboticabal/SP). Não usar.

STACK: Astro (estático) + TypeScript strict + pnpm. Ilhas mínimas em TS puro (sem React se não precisar).
Sem GSAP, sem Lenis, sem jQuery. Animação = CSS + Web Animations API + IntersectionObserver.
Imagens via astro:assets (AVIF/WebP, srcset). Fontes self-hosted. Sem dependência de CDN em runtime.

ORÇAMENTO: LCP < 2,0 s (4G simulado), CLS < 0,05, INP < 200 ms, Lighthouse ≥ 95 em todas as categorias
(mobile e desktop), JS inicial < 35 KB gz, contraste AA. prefers-reduced-motion respeitado em TUDO.

IDENTIDADE
- Logo: brand/*.svg (vetor oficial WAXLO). Símbolo = dois "pentes" encaixados. Cores do logo:
  azul #1E327A (símbolo), navy #030B27 (nome). Não redesenhar, não esticar, não trocar cor do logo.
- Paleta do site: --navy #030B27 · --azul #1E327A · --concreto #D8D5CF · --gelo #F4F3F0 ·
  --vidro #7F948D · --led #C9A46A (só em linhas finas/detalhes, como as fitas de LED da fachada).
  NÃO usar preto+dourado como estética geral nem navy+areia (já usados pela WAXLO).
- Tipografia: Gambetta (display, Fontshare/ITF FFL) · Switzer (texto/UI, Fontshare/ITF FFL) ·
  IBM Plex Mono (cotas, áreas, datas). Archivo só existe dentro do logo (já em curvas).
- ASSINATURA VISUAL "A COTA": símbolo de cota de nível de desenho arquitetônico (▽ +0,00).
  Aparece na entrada (linha de nível sobe e revela a fachada por pavimento), no trilho de cota lateral
  (scroll = altura), no diário de obra (corte em elevação) e no explorador de plantas (andares da fachada).
  Assinaturas PROIBIDAS (já usadas): A Contraforma, A Fresta, O Degradê, O Florescer, Linha da Vida,
  A Curva, A Coluna, Luz de Treino, Verbete, O Fiel, Edição Todalinda.

CONTATO: WhatsApp (47) 98823-3229 → link único via linkWhatsApp(contexto). Instagram @elevaempreendimentos.
E-mail, horário, previsão de entrega: PENDENTES.
```

## Mapa do repositório
- `src/config/` — `tipos.ts` (Campo<T>, Status), `empresa.ts`, `site.ts` (PRODUCAO, MOSTRAR_PRECOS).
- `src/content/empreendimentos/` — um arquivo por empreendimento + registro em `index.ts`. Schema Zod em `src/content/schema.ts`; collection `empreendimentos` em `src/content.config.ts`.
- `src/lib/guard.ts` — coleta pendências; `assertSemBloqueantes()` roda no `astro.config.ts` (build com `PUBLIC_ENV=production`) e no layout base.
- `src/lib/whatsapp.ts` — `linkWhatsApp(contexto)`: única origem de `wa.me` (checado por `scripts/check-whatsapp.mjs`).
- `src/lib/legal.ts` + `src/components/AvisoLegal.astro` — texto de incorporação, legenda de render, memorial, áreas.
- Mídia: raster publicável em `src/assets/media/` (astro:assets → AVIF/WebP); vídeo, pôster e vetor em `public/media/`; **não publicável** (rosto sem autorização, texto queimado, conflito) em `referencia/media/`, fora do build. Metadados em `scripts/media-meta.mjs` → `pnpm manifest` gera `public/media/media.manifest.json` (o manifest valida a pasta certa). O build falha se qualquer mídia não publicável aparecer no `dist`.
- `src/lib/midia.ts` — `imagem(arquivo)` / `urlPublica(arquivo)`: única porta de entrada para mídia; recusa não publicável e render fora de `<ImagemRender>`.
- Design system: `src/styles/tokens.css` (cores, escala fluida, grade 12 col, linhas, movimento), `src/styles/fontes.css` (GERADO por `scripts/fontes.py`), componentes `Cota`, `Botao`, `Etiqueta`, `Ficha`, `ImagemRender`, `Logo`. Vitrine em `/_estilo`.
- Fontes self-hosted em `public/fonts/` (licenças em `public/fonts/LICENSES/`). Gambetta/Switzer vêm do Fontshare via `python3 -I scripts/fontes.py` (precisa de api.fontshare.com e `pip install fonttools brotli`). A ITF FFL proíbe subset/conversão: Gambetta e Switzer são os WOFF2 oficiais, byte a byte.
- `brand/` — masters do logo (não editar, não recolorir). `_brutos/` — brutos do Instagram, fora do build/deploy. `docs/` — investigação, mapa de mídia, pacote de prompts.

- Hero/entrada: `src/components/HeroEntrada.astro` (máscara --concreto + linha de nível via WAAPI; script inline no `<head>` de `src/pages/index.astro` decide a entrada antes da 1ª pintura). Calibragem em `cotasFachada` do empreendimento; o recorte retrato é só horizontal, então os mesmos y% valem no mobile. Rótulos de pavimento só aparecem com `pavimentos` exibível (hoje `aviso` → somem em produção).
- Home (`src/pages/index.astro`): seções em `src/components/home/` (Manifesto, Fatos, PlantasTeaser, ObraTeaser, LocalizacaoTeaser, ElevaTeaser, CtaFinal), cada uma lendo o config e sumindo o que não é exibível. Textos editoriais com status em `src/config/textos.ts` (manifesto = `aviso`, some em produção). `TrilhoCota.astro` (régua fixa ≥ 64rem, `aria-current="location"`; barra de progresso no topo no mobile via CSS scroll-driven). Revelação por máscara horizontal em `src/scripts/revela.ts` (observa o pai do alvo: o Chrome conta o clip-path do alvo). Seções abaixo da dobra usam `.secao-adiada` (content-visibility) — foi o que manteve o LCP mobile < 2 s.
- `VideoJanela.astro`: vídeo muted/loop/preload=none, só toca visível e sem reduced-motion/Save-Data, botão de pausa; pôster é `<picture>` lazy atrás do vídeo (o atributo `poster` disputava o LCP). `obra-laje-loop` tem legendas queimadas → `referencia/media/`.
- Página do empreendimento: rota dinâmica `src/pages/[empreendimento]/index.astro` (uma por item do registro). Seções em `src/components/empreendimento/` (Abertura, FichaTecnica em `<table>`, AreasComuns, Filme em `<dialog>`, Faq com JSON-LD só de itens confirmados). Linhas da ficha e resumo de tipologias em `src/lib/empreendimento.ts` (cada linha carrega o status de origem). Mídia da página no campo `midia` do empreendimento (abertura, áreas comuns, filme com `duracaoSegundos` medida no arquivo).
- Plantas: `src/pages/[empreendimento]/plantas/index.astro` (explorador + planta) e `[tipologia].astro` (uma página por tipologia; espelhada herda a de origem via `tipologiasResolvidas()` em `src/lib/empreendimento.ts`). `ExploradorFachada.astro` = abas verticais (↑/↓/Home/End, Enter leva ao 1º cartão) sobre `cotasFachada`; só renderiza com `pavimentos` exibível (hoje `aviso` → em produção a página mostra só os cartões). `PlantaPavimento.astro` lê `plantaPavimento` do config (imagem + polígonos 0–100 por tipologia, cada um com status). Medidas em Plex Mono usam `.medida` (sem caixa-alta: "m²").
- Diário de obra: `src/pages/obra.astro` + `src/components/obra/CorteObra.astro` (cada marco = uma laje num corte SVG; mais recente no alto; próximas etapas tracejadas; foto com `pessoasReais` só entra com `autorizacao: true`). Marco aceita `midia` (uma ou várias fotos) e `video` (VideoJanela). Como a Eleva atualiza: `docs/COMO_ATUALIZAR_OBRA.md`.
- Localização: `src/pages/localizacao.astro` (um bloco por empreendimento com `localizacao` no config). Contexto da cidade em `src/config/cidades.ts` (cada número com status e `fonte`). `MapaEsquema.astro` = SVG sem ruas nem escala + link de busca do Google Maps (`src/lib/mapa.ts`); nada de iframe/script de mapa. `PontosProximos.astro` só lista `pontosProximos` confirmado (hoje `aviso` → some em produção); proibido estimar distância. Vídeo do drone = recorte 0–6 s (o original tem logo queimado, em `referencia/media/`). `VideoJanela` põe a legenda de render sozinho quando o vídeo tem `legendaRender`.
- A Eleva / Contato / Privacidade: `src/pages/a-eleva.astro` (só fatos do config; `eleva/Socios.astro` pronto e desligado — `empresa.socios` opcional, sem foto), `src/pages/contato.astro` + `contato/FormContato.astro` (sem backend: monta a mensagem no navegador com `src/lib/contato.ts` e abre `linkWhatsApp('contato', texto)`; campos de texto sem `name`; consentimento nunca pré-marcado; e-mail/horário só se confirmados), `src/pages/privacidade.astro` (descreve o site como é hoje; `encarregado` LGPD é `aviso`). `BotaoFlutuante.astro` (CSS scroll-driven, some com `html.entrada`; `Base flutuante={false}` no /contato e nas tipologias, que usam `BarraConsulta.astro`). `BannerConsentimento.astro` só renderiza com `ANALYTICS` em `src/config/site.ts` (hoje null); Recusar/Aceitar com o mesmo peso.
- SEO/GEO: `src/lib/seo.ts` (JSON-LD Organization/ApartmentComplex/BreadcrumbList; `semAvaliacao()` barra AggregateRating/Review; Offer só com `MOSTRAR_PRECOS`), `Base` completa o título com a desambiguação (`tituloCompleto`) e emite OG/Twitter/canonical. Domínio = `empresa.dominio` (PENDENTE): sem ele não há canonical, og:image absoluta, BreadcrumbList nem sitemap. `robots.txt`/`sitemap.xml` gerados no fim do build (integração `eleva:seo` no `astro.config.ts`; fora de produção, robots bloqueia tudo). `/llms.txt` e `/{slug}.md` em `src/lib/textoIa.ts` (só `confirmado`, nunca `aviso`). OG 1200×630 em `src/pages/og/[slug].jpg.ts` (sharp; legenda de render pré-renderizada por `scripts/og-legenda.py`). `pnpm seo:check` valida o JSON-LD do dist offline (também no CI). Ficha do Google: `docs/GOOGLE_BUSINESS_PROFILE.md`.
- Navegação: `src/components/SiteNav.astro` (menu mobile com Popover API, sem JS), links em `src/config/navegacao.ts`. Botão "Voltar" no topo de toda página interna: `src/components/Voltar.astro` no header do `Base` (some na home); sem JS leva à página-mãe (`destinoVoltar()` em `src/lib/voltar.ts`: tipologia → Plantas → Essenza → Início), com histórico do próprio site usa `history.back()` e devolve ao ponto da rolagem.
- QA/compliance: `scripts/compliance.mjs` varre o `dist` no fim do `pnpm build` (incorporação em toda página que cita o Essenza — com cartório em produção; render só em `<figure>` com `data-legenda-render`; palavras proibidas; preço; "≈"/"aproximad" em m²; wa.me; rosto identificável sem autorização → erro, pessoas sem rosto → aviso). O rodapé do `Base` traz o registro da incorporação (`avisoRodape`, false nas páginas com `<AvisoLegal>` no corpo). Relatório e roteiro de leitor de tela em `docs/QA.md`.
- Performance: imagens do Manifesto ficam `display:none` sob `html.entrada` (lazy + display:none não baixa → nada disputa com o LCP); `VideoJanela` só toca após `load` (`prioridade` deixa o pôster eager quando ele é o LCP); `PlantaPavimento prioridade` nas páginas onde a planta é o LCP. Scroll-driven animation em LONGHANDS (`animation-name`… + `animation-timeline`): o minificador funde o atalho e o Chrome descarta.

- Deploy (Vercel): `vercel.json` com `cleanUrls: true` é obrigatório — o build é `format: 'file'` (`/obra` → `obra.html`); sem ele toda rota além da home dá 404. Cache imutável em `/_astro` e `/fonts`, headers de segurança. `src/pages/404.astro` → `dist/404.html`. Sem `PUBLIC_ENV=production` no projeto da Vercel o deploy é o build de dev (robots bloqueia tudo, dados `aviso` visíveis). Com ele, robots só libera a indexação quando `empresa.dominio` for confirmado.

## Comandos
- `pnpm dev` — dev com faixa "PENDÊNCIAS (n)".
- `pnpm build` — manifest check + astro check + grep WhatsApp + build + compliance (passa com pendências; dado `aviso` aparece marcado fora de produção).
- `pnpm build:prod` — `PUBLIC_ENV=production`: FALHA se houver campo `bloqueante` (hoje nenhum: passa, com compliance estrito). O CI roda este build.
- `pnpm seo:check` — valida o JSON-LD do `dist` (schema.org + rich results), falha com AggregateRating/Review.
- `pnpm compliance` — roda só a varredura de compliance sobre o `dist` atual (`PUBLIC_ENV=production` para o modo estrito).
- `pnpm manifest` — regenera o manifest após adicionar mídia (e a entrada em `scripts/media-meta.mjs`).

## Convenções
- Uma sessão = um prompt do pacote = um commit. Capturas 390 px e 1440 px a cada prompt.
- Dado novo entra primeiro no config com status; componente decide exibir via `publicavel()` / `exibivel()`.
- Rotas que começam com `_` (ex.: `/_estilo`) usam rota dinâmica, porque o Astro ignora `src/pages/_*`.
