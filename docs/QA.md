# QA — Eleva Empreendimentos (Prompt 10)

Data da rodada: 19/12/2026. Branch `claude/zen-carson-g0utps`.

## 1. Lighthouse (mobile e desktop, todas as páginas)

Como medir: build de produção **de teste** (domínio `dominio-teste.example` e cartório "TESTE" só durante o build,
revertidos em seguida; nada disso foi commitado), servido com `pnpm preview`, Lighthouse 12, throttling simulado padrão
(mobile = Moto G Power em 4G lento; desktop = preset desktop). Ordem das notas: Performance / Acessibilidade /
Boas práticas / SEO. LCP em ms. TBT 0 ms em todas as linhas.

| Página | Mobile | LCP mobile | Desktop | LCP desktop | CLS (pior) |
|---|---|---|---|---|---|
| Home (`/`) | 99/100/100/100 | 1955 | 100/100/100/100 | 484 | 0.000 |
| Essenza Residence (`/essenza-residence`) | 99/100/100/100 | 1804 | 100/100/100/100 | 406 | 0.000 |
| Plantas (`/essenza-residence/plantas`) | 99/100/100/100 | 1802 | 100/100/100/100 | 405 | 0.000 |
| Final 01 (`/essenza-residence/plantas/final-01`) | 99/100/100/100 | 1804 | 100/100/100/100 | 403 | 0.000 |
| Final 02 (`/essenza-residence/plantas/final-02`) | 99/100/100/100 | 1803 | 100/100/100/100 | 404 | 0.000 |
| Final 03 (`/essenza-residence/plantas/final-03`) | 99/100/100/100 | 1802 | 100/100/100/100 | 406 | 0.000 |
| Diário de obra (`/obra`) | 100/100/100/100 | 1508 | 100/100/100/100 | 364 | 0.000 |
| Localização (`/localizacao`) | 99/100/100/100 | 1807 | 100/100/100/100 | 407 | 0.000 |
| A Eleva (`/a-eleva`) | 100/100/100/100 | 1655 | 100/100/100/100 | 405 | 0.003 |
| Contato (`/contato`) | 100/100/100/100 | 1503 | 100/100/100/100 | 324 | 0.000 |
| Privacidade (`/privacidade`) | 100/100/100/100 | 1502 | 100/100/100/100 | 363 | 0.000 |

SEO 100 só com domínio confirmado: sem domínio o build gera `robots.txt` com `Disallow: /` e as páginas não têm
canonical, então o SEO local cai para 63 nas medições sem domínio. É o comportamento esperado até `empresa.dominio`.

### O que foi corrigido nesta rodada

- **LCP da home no mobile (≈ 2,03 s → 1,80–1,96 s).** As imagens do Manifesto (render da portaria e assinatura) ficam
  `display: none` enquanto `html.entrada` existe: imagem lazy com `display: none` não baixa, então nada disputa banda com
  a fachada. As caixas guardam a proporção e a seção está abaixo da dobra (CLS 0). Sem JS, `html.entrada` nunca existe.
- **srcset do Manifesto** (480/640/800/1280): o mobile baixava 960 px para 721 px de largura útil.
- **LCP lazy** nas plantas, tipologias e localização: a planta do pavimento e o pôster do drone agora são
  `eager` + `fetchpriority="high"` onde são o LCP.
- **Vídeos só depois do `load`** (`VideoJanela`): o MP4 (≈ 620 KB no drone) entrava no grafo do LCP.
- **Bug de CSS achado na revisão**: o minificador juntava `animation-timeline` no atalho `animation`, que o Chrome
  descarta. Resultado: o botão flutuante aparecia sem rolagem e a barra de progresso do trilho não andava. Agora em
  longhands (`BotaoFlutuante`, `TrilhoCota`).

### Orçamento

| Item | Meta | Medido |
|---|---|---|
| LCP mobile | < 2,0 s | 1,50–1,96 s (pior: home, 1,955 s) |
| CLS | < 0,05 | 0 (A Eleva desktop: 0,003) |
| TBT (proxy de INP) | — | 0 ms em todas |
| JS inicial | < 35 KB gz | < 3 KB gz (home: scripts inline + `revela`) |
| Lighthouse | ≥ 95 | 99–100 em todas as categorias |

## 2. Acessibilidade

### axe-core (wcag2a, wcag2aa, wcag21aa, best-practice)

Todas as 12 páginas, em 390 e 1440 px: **0 violações**. Duas foram corrigidas nesta rodada:
- `landmark-unique` na home (dois `<aside aria-label="Informações legais">`): o aviso legal virou `<div>`, que não é
  landmark.
- `scrollable-region-focusable` no `/_estilo` (tabela de contraste rolável): `tabindex="0"` + `role="region"` com rótulo.

Sem rolagem horizontal em nenhuma página nos dois tamanhos.

### Só teclado (Tab / Shift+Tab / Enter / setas)

**Home** — 1. "Pular para o conteúdo" (Enter leva o foco ao `<main id="conteudo">`) · 2. logo · 3–7. navegação ·
8. "Consultar pelo WhatsApp" · 9–10. CTAs do hero · 11. "Explorar as plantas" · 12. botão Pausar do vídeo ·
13–14. diário e localização. Qualquer tecla durante a entrada leva ao estado final (`html.entrada` sai).
Todos com anel de foco visível.

**Plantas** — navegação → migalhas → abas dos andares (botões `role="tab"`): ↑/↓ trocam de andar com
`aria-selected`, Home/End vão ao primeiro/último, Enter leva ao primeiro cartão do andar → cartões dos finais
(anel de foco no cartão inteiro, via `:has(:focus-visible)`) → contornos da planta.

**Contato** — WhatsApp → Instagram → Nome → WhatsApp (opcional) → grupo de interesse (setas entre as opções) →
Mensagem → consentimento → link da política → "Abrir no WhatsApp". Envio vazio: resumo "3 campos precisam de
atenção." em `aria-live="polite"`, foco vai ao primeiro campo com erro, campos marcados com `aria-invalid` e
`aria-describedby`.

### Leitor de tela — roteiro curto (para rodar no VoiceOver/macOS e no NVDA/Windows)

A árvore de acessibilidade foi conferida por script (landmarks, títulos, nomes). O roteiro abaixo é para uma pessoa
confirmar a fala real antes de publicar; não foi executado com leitor de tela nesta sessão.

| Página | Passo | Esperado |
|---|---|---|
| Home | Abrir a página | "Essenza Residence · Apartamentos em Ituporanga/SC \| Eleva Empreendimentos", idioma pt-BR |
| Home | Rotor/NVDA+F7 → Marcos | banner, navegação "Principal", principal, seções (Manifesto, Fatos, Plantas, Obra, Localização, Eleva, Converse), navegação "Seções desta página", contentinfo, "Atalho para o WhatsApp" |
| Home | Rotor → Títulos | H1 "Essenza Residence"; H2 por seção |
| Home | Ler a fachada | alt descritivo + legenda "Imagens meramente ilustrativas…" lida logo depois |
| Home | Vídeo da obra | botão "Pausar vídeo: …" com estado (`aria-pressed`) |
| Plantas | Abas dos andares | "1º pav., aba, 1 de 3, selecionada"; setas trocam e anunciam o painel |
| Plantas | Cartão | "Final 01, Frente, link" com programa e área aproximada |
| Contato | Enviar vazio | anuncia "3 campos precisam de atenção."; foco em "Nome, campo de edição, inválido" |
| Contato | Consentimento | "Li a política de privacidade e concordo…, caixa de seleção, não marcada" |

## 3. Compliance (`scripts/compliance.mjs`)

Roda no fim do `pnpm build` (e portanto no CI) e falha o build. Varre o `dist` inteiro (HTML, `.md`, `llms.txt`):

| Regra | Como é checado |
|---|---|
| Incorporação com cartório | toda página/texto que cita "Essenza" contém "Incorporação registrada sob …, matrícula …, no …". Em produção o cartório tem de estar preenchido; fora dela, cartório pendente é aviso (o guard já barra a produção). |
| Legenda de render | todo `<img>` cujo arquivo é render no manifest (`legendaRender`) está dentro de um `<figure>` com `data-legenda-render` e o texto legal exato. |
| Palavras proibidas | "garantid", "melhor ", "único", "últimas unidades", "imperdível", "valorização" no texto visível, em `alt`/`title`/`aria-label`/`content` e no JSON-LD. |
| Preço | com `MOSTRAR_PRECOS=false`: nenhum "R$ 0…", nenhum `price`/`priceCurrency` no JSON-LD. |
| Áreas | todo "N m²" tem "≈" antes ou "aproximad" por perto. Exceção documentada: área construída do CNO (não é área privativa). |
| WhatsApp | reusa `scripts/check-whatsapp.mjs` (wa.me só em `src/lib/whatsapp.ts`). |
| Pessoas | mídia com rosto identificável e `autorizacao ≠ true` publicada → erro. |

Testado com violações plantadas no `dist` (palavra proibida, preço, área sem "≈", render sem legenda e fora de
`<figure>`, página sem incorporação): todas derrubam o script.

**Desvio consciente do texto do prompt.** O prompt pede falha para qualquer `pessoasReais=true` sem autorização. O
cliente decidiu manter o loop da fundação (operários de capacete, sem rosto identificável). Por isso o script falha
para rosto identificável (regra 7 do projeto) e só **avisa** para pessoas sem rosto identificável. As fotos de
operários que não estão em uso também saíram do `dist`: o Astro emitia os originais em `_astro/` por causa do glob de
mídia, e o `eleva:guard` agora remove esses originais quando nenhuma página os referencia.

Para que toda página que cita o Essenza (todas citam, pela navegação) traga o registro, o rodapé do layout mostra o
texto de incorporação de cada empreendimento. Páginas que já têm `<AvisoLegal>` no corpo usam `avisoRodape={false}`.

## 4. Revisão "cara de IA"

- Gradiente roxo: nenhum. O único `repeating-linear-gradient` é a hachura do terreno no corte da obra (desenho técnico).
- Sombra genérica: a única (`box-shadow` do botão flutuante) saiu; ficou o fio `--led`.
- Emoji: nenhum no site. `✓`/`✖` só na tabela de contraste do `/_estilo` (página interna, noindex) e no log do guard.
- Ícone decorativo: os SVGs existentes têm função (▽ da cota, seta do explorador, símbolo da marca, play/pausa).
- Seções iguais: cada seção da home tem composição própria na grade de 12 colunas e entra pela cota (Nív. 1–6):
  hero em altura total com a linha de nível; manifesto em duas metades com render sangrado; fatos em três colunas com
  fio de cota; plantas em lista técnica com a planta; obra com janela de vídeo; localização com endereço em display;
  Eleva com o símbolo; cobertura em navy com o aviso legal.

## 5. Capturas

`docs/capturas/prompt-10/`: todas as 12 páginas em 390 e 1440 px — `*-tela.png` (primeira tela) e `*.jpg` (página
inteira, costurada por telas; a 1ª faixa traz a navegação). Entrada da home: `entrada-390.mp4`, `entrada-1440.mp4`
e `entrada-390.gif` (≈ 4 s). Capturas feitas no build sem `PUBLIC_ENV=production`: os dados `aviso` aparecem com a
marca tracejada "a confirmar" e o aviso legal mostra `[CARTÓRIO PENDENTE]`.

## 6. Aceite: build de produção

`pnpm build:prod` **falha** hoje, de propósito:

```
[eleva:guard] Build de produção bloqueado: 1 campo(s) 'bloqueante' sem confirmação.
  ✖ essenza-residence.cartorio
```

Para liberar: preencher `cartorio` em `src/content/empreendimentos/essenza-residence.ts` com o nome do cartório
confirmado pela Eleva e status `confirmado`. A partir daí o mesmo build passa no guard e no compliance (verificado com
um cartório de teste, não commitado).

## 7. Checklist de entrega ao cliente

- [ ] Cartório confirmado → build de produção liberado
- [ ] Quadro de áreas e plantas oficiais trocados no config (status → confirmado)
- [ ] Renders originais em alta substituindo os frames de vídeo
- [ ] Previsão de entrega (se autorizada)
- [ ] Domínio definido + Google Business Profile criado (`docs/GOOGLE_BUSINESS_PROFILE.md`)
- [ ] Autorização de imagem (se usar pessoas reais)
- [ ] Origem das imagens da cidade confirmada (autoria da foto de Ituporanga ao pôr do sol)
- [ ] Aprovação do manifesto (`src/config/textos.ts`, hoje `aviso`)
- [ ] Encarregado LGPD e revisão jurídica da política de privacidade
- [ ] Leitor de tela: rodar o roteiro da seção 2 no VoiceOver e no NVDA
