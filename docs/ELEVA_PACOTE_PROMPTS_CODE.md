# ELEVA EMPREENDIMENTOS · PACOTE DE PROMPTS PARA O CLAUDE CODE (ULTRA PREMIUM)

> WAXLO · 18/12/2026 · repo `joaoCanonica/eleva-empreendimentos`
> **Uma sessão = um prompt = um commit.** Não pular a ordem. Cada prompt termina com capturas em **390 px e 1440 px** e com os critérios de aceite conferidos.
> Antes do Prompt 0, rode `bash eleva-repo-kit/organizar-repo.sh` na raiz do repo.

---

## COMO USAR
1. Abra o Claude Code na raiz do repo, já organizado (`brand/`, `public/media/`, `docs/`, `_brutos/`).
2. Cole o **BLOCO DE CONTEXTO** uma vez. O Prompt 0 salva o bloco em `CLAUDE.md` e `AGENTS.md`.
3. Cole um prompt por vez, revise as capturas, faça o commit e só então siga para o próximo.
4. Tudo marcado **PENDENTE** sai do config como `bloqueante` ou `aviso`. **Nunca preencher com dado inventado.**

---

## BLOCO DE CONTEXTO (vai para CLAUDE.md / AGENTS.md)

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
   "Incorporação registrada sob R-12-33.449, matrícula 33.449, no {cartorio}." O cartório é PENDENTE
   (provável: Ofício de Registro de Imóveis de Ituporanga/SC). Sem cartório confirmado → build de produção falha.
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
E-mail, horário, previsão de entrega, cartório: PENDENTES.
```

---

## DADOS-SEMENTE (colar no Prompt 0 para virar `src/config/`)

```ts
// src/config/empresa.ts
export const empresa = {
  razaoSocial: { v: 'Eleva Empreendimentos LTDA', s: 'confirmado' },
  nomeFantasia: { v: 'Eleva Empreendimentos', s: 'confirmado' },
  cnpj: { v: '61.764.942/0001-30', s: 'confirmado' },
  sede: { v: 'Comunidade Nova Itália, 4405 — Bairro Nova Itália, Aurora/SC — CEP 89186-000', s: 'confirmado' },
  whatsapp: { v: '5547988233229', s: 'confirmado' },
  instagram: { v: 'https://www.instagram.com/elevaempreendimentos/', s: 'confirmado' },
  email: { v: null, s: 'aviso' },                 // PENDENTE
  horario: { v: null, s: 'aviso' },               // PENDENTE
  socios: { v: null, s: 'opcional' },             // só com autorização
  dominio: { v: null, s: 'aviso' },               // PENDENTE (não usar elevaempreendimentos.com.br)
} as const;

// src/content/empreendimentos/essenza-residence.ts
export const essenza = {
  slug: 'essenza-residence',
  nome: 'Essenza Residence',
  endereco: { v: 'Rua Canadá, 524 — Jardim América, Ituporanga/SC — CEP 88400-000', s: 'confirmado' },
  geo: { v: null, s: 'aviso' },                   // pegar lat/lng exata com a Eleva
  cno: { v: '900269481673', s: 'confirmado' },
  areaConstruidaCNO: { v: 1192, s: 'confirmado' }, // m²
  incorporacao: { registro: 'R-12-33.449', matricula: '33.449', s: 'confirmado' },
  cartorio: { v: null, s: 'bloqueante' },         // PENDENTE — provável Ofício de RI de Ituporanga/SC
  pavimentos: { v: { terreo: 'garagem em pilotis + portaria', tipo: 3 }, s: 'aviso' }, // pelos renders; confirmar
  unidadesPorAndar: { v: 3, s: 'aviso' },
  totalUnidades: { v: 9, s: 'aviso' },            // inferido 3×3; confirmar
  previsaoEntrega: { v: null, s: 'aviso' },       // PENDENTE
  status: { v: 'em obra', s: 'confirmado' },
  arquitetura: { v: null, s: 'opcional' },        // PENDENTE autorização
  diferenciaisComuns: { v: ['Fachada contemporânea com pele de vidro','Elevador','Hall de entrada mobiliado e decorado',
     'Salão de festas mobiliado','Espaço kids / playground','Lavabo nas áreas comuns'], s: 'confirmado' },
  acabamentos: { v: ['Living integrado','Churrasqueira a carvão','Porcelanato nas áreas sociais',
     'Piso laminado nas áreas íntimas','Forro de gesso'], s: 'confirmado' },
  tipologias: [
    { id: 'final-01', nome: 'Final 01', posicao: 'frente', areaPrivativaAprox: { v: 110, s: 'aviso' },
      programa: '2 suítes + 1 dormitório', vagas: { v: 2, s: 'aviso' },
      ambientes: { v: [['Sala TV/jantar','≈16,16 m²'],['Cozinha','≈10,00 m²'],['Suíte','≈16 m²'],['Suíte','≈15,56 m²'],
        ['Dormitório',null],['BWC','≈6,00 m²'],['BWC','≈5,88 m²'],['Lavação','≈4,64 m²']], s: 'aviso' } },
    { id: 'final-02', nome: 'Final 02', posicao: 'fundos', areaPrivativaAprox: { v: 82, s: 'aviso' },
      programa: '1 suíte + 1 dormitório', vagas: { v: 1, s: 'aviso' },
      ambientes: { v: [['Living + jantar + cozinha','≈33,21 m²'],['Suíte','≈14,20 m²'],['Dormitório','≈11,40 m²'],
        ['BWC','≈4,05 m²'],['BWC','≈3,42 m²'],['Lavação','≈3,06 m²']], s: 'aviso' } },
    { id: 'final-03', nome: 'Final 03', posicao: 'fundos', espelhoDe: 'final-02' },
  ],
  precos: { mostrar: false, tabela: null },        // CONFLITO 599 mil × 690–730 mil — não publicar
  obra: [ // diário — datas confirmadas pelo Instagram
    { data: '2026-01', marco: 'Lançamento do Essenza Residence' },
    { data: '2026-05-06', marco: 'Sapatas concretadas', midia: 'obra/fundacao-concretagem-sapata.jpg' },
    { data: '2026-06-09', marco: 'Concretagem do 1º pavimento' },
    { data: '2026-08-18', marco: 'Visita de alunos do Colégio Galileu à obra' },
    { data: '2026-09-16', marco: 'Chegada das vigotas', midia: 'obra/vigotas-formas-pavimento.jpg' },
    { data: '2026-09-24', marco: 'Primeira laje concretada', midia: 'obra/laje-drone-bomba.jpg' },
    { data: '2026-11-11', marco: 'Pilares do 2º pavimento' },
    { data: '2026-12-15', marco: 'Concretagem da segunda laje', midia: 'obra/laje-concretagem-equipe.jpg' },
  ],
};
```

---

## PROMPT 0 — Fundação, config tipada e trava legal

```
Leia CLAUDE.md (cole o BLOCO DE CONTEXTO nele e em AGENTS.md se ainda não existirem) e docs/ELEVA_MAPA_MIDIA.md.

1. Crie o projeto Astro (TS strict, pnpm) NA RAIZ, preservando brand/, public/, docs/ e _brutos/.
   Adicione _brutos/ ao .vercelignore/.gitattributes conforme necessário para não entrar no build.
2. Crie src/config/empresa.ts e src/content/empreendimentos/essenza-residence.ts com os DADOS-SEMENTE
   (tipos fortes: Campo<T> = { v: T | null; s: 'confirmado'|'opcional'|'aviso'|'bloqueante' }).
   Content collection "empreendimentos" com schema Zod, para N empreendimentos.
3. src/lib/guard.ts: em `astro build` com PUBLIC_ENV=production, falha listando cada campo 'bloqueante'.
   Em dev mostra uma faixa discreta "PENDÊNCIAS (n)" só no localhost, com a lista.
4. src/lib/whatsapp.ts: linkWhatsApp(contexto) → única função que gera wa.me, com mensagem por contexto
   ('home','planta:final-01','visita-obra','localizacao', ...). Nenhum outro wa.me no código (teste com grep no CI).
5. src/lib/legal.ts: textoIncorporacao(emp) e LEGENDA_RENDER; componente <AvisoLegal emp> reutilizável.
6. public/media/media.manifest.json gerado por script (scripts/manifest.mjs) a partir das pastas:
   { arquivo, tipo, origem, qualidade (A|B|C), legendaRender (bool), pessoasReais (bool), autorizacao (bool|null), alt }.
   Preencha alt descritivo e factual em pt-BR. Marque renders com legendaRender=true; obra-leitura-projeto*.jpg com pessoasReais=true, autorizacao=null.
7. Layout base com <head> completo (lang pt-BR, meta, favicon.svg, apple-touch-icon), skip-link, landmarks.
8. Página /_estilo (noindex) vazia por enquanto.

ACEITE: pnpm build passa em dev e falha em produção apontando "cartorio". grep "wa.me" só acha whatsapp.ts.
Capturas 390/1440 da home placeholder com a faixa de pendências. Commit: "chore: fundação, config tipada e trava legal".
```

---

## PROMPT 1 — Design system e página /_estilo

```
1. Fontes: baixe Gambetta (variável) e Switzer (variável) no Fontshare (licença ITF Free Font License —
   salve a licença em public/fonts/LICENSES/) e IBM Plex Mono 400/500 (@fontsource ou arquivos OFL).
   Subset latin + latin-ext, woff2, font-display: swap, preload só do display usado acima da dobra.
   Fallbacks com size-adjust/ascent-override para CLS ≈ 0.
2. tokens.css: cores do contexto; escala tipográfica fluida (clamp) — display até ~8.5rem no desktop,
   corpo 1.0625rem/1.6; grid de 12 colunas com margens generosas (desktop ≥ 6vw); espaçamento em múltiplos de 8;
   raio 0 nos blocos principais (arquitetura = arestas), 2px em controles.
   Linha fina padrão: 1px var(--navy) a 18% / em fundo escuro var(--gelo) a 22%. Linha "LED": 1px var(--led).
3. Componentes base: <Cota valor="+0,00" rotulo="Rua Canadá, 524"> (▽ desenhado em SVG inline, Plex Mono),
   <Botao variante="primario|secundario|texto">, <Etiqueta>, <Ficha chave valor status> (renderiza nada se status≠confirmado/aviso conforme regra),
   <ImagemRender> (sempre com legenda legal), <Logo variante="cor|negativo|horizontal|simbolo"> lendo brand/.
4. /_estilo mostra tudo: cores com contraste calculado, tipos, cotas, botões, logos em fundo claro/escuro.

ACEITE: AA em todas as combinações usadas (anote razões na própria /_estilo). Nenhuma fonte de CDN.
Capturas 390/1440 de /_estilo. Commit: "feat: design system Eleva (A Cota)".
```

---

## PROMPT 2 — A ENTRADA "A Cota" + hero (o momento ultra premium)

```
Objetivo: a primeira impressão melhor que a de rituaali.com.br, mas com significado — o prédio "sobe".

Imagem: public/media/fachada/fachada-frontal-crepusculo-master.jpg (4050×3376). Gere variantes AVIF/WebP
(640, 960, 1280, 1920, 2560) com <picture>; no mobile use art-direction com recorte vertical centrado na torre.
Calibragem inicial das linhas (porcentagem da altura da imagem — ajuste olhando a captura):
platibanda 13,5 · laje de cobertura 22 · laje 3º/2º 40,3 · laje 2º/1º 59,3 · topo do térreo ~79 · calçada 100.
Guarde em src/content/empreendimentos/essenza-residence.ts → cotasFachada.

Sequência (total ≤ 2,4 s, pulável com clique/tecla/scroll, uma vez por sessão via sessionStorage com try/catch):
 t0   fundo --concreto. Linha horizontal 1px --navy na base + <Cota "+0,00 · Rua Canadá, 524">.
 t1   a linha SOBE; abaixo dela a fachada aparece (clip-path inset de baixo para cima, ease-out longo, sem bounce).
      Ao cruzar cada laje calibrada, um rótulo em Plex Mono acende à direita: TÉRREO → 1º PAV. → 2º PAV. → 3º PAV.
      (somente os pavimentos confirmados no config; nada de metros).
 t2   no topo a linha vira o fio inferior da navegação; o logo horizontal negativo entra; headline aparece.
Estado final (= o que reduced-motion e no-JS veem imediatamente): fachada inteira, nav, headline, CTAs.

LCP: a imagem do hero é o LCP e deve ser pintada IMEDIATAMENTE (fetchpriority=high, sem esperar JS).
A animação é uma máscara por cima (overlay cor --concreto que se recolhe), não um atraso do carregamento.

Headline (rascunho para aprovação, sem superlativo): "Um prédio. Três apartamentos por andar." ·
sub: "Essenza Residence, no Jardim América, em Ituporanga. Em obra." (puxe "três por andar" do config; se aviso, use só a sub).
CTAs: "Consultar disponibilidade" (linkWhatsApp('home')) · "Ver as plantas" (âncora).
Nav: logo · O Essenza · Plantas · Obra · Localização · A Eleva · [Consultar]. Mobile: menu de tela cheia sobre --navy.
Rodapé do hero: <AvisoLegal> curto + legenda de render.

ACEITE: LCP < 2 s no Lighthouse mobile; CLS 0; animação 60 fps (só transform/clip-path/opacity);
reduced-motion = estado final direto; Esc/clique pula. Gravar 3 capturas da sequência (t0, meio, final) em 390 e 1440.
Commit: "feat: entrada A Cota e hero".
```

---

## PROMPT 3 — Home: manifesto, 3 fatos, trilho de cota

```
Seções da home, nesta ordem, cada uma = um "pavimento" no trilho:
 1. Hero (pronto).
 2. MANIFESTO — portaria-letreiro-alta.jpg em meia tela (parede de concreto com letreiro dourado) + texto curto
    baseado no post de 17/06/2026 ("Mais do que construir um residencial…") — PARAFRASEAR em 3 frases sóbrias, marcar
    o texto como aviso até a Eleva aprovar. Assinatura cursiva essenza-assinatura.svg em tamanho pequeno.
 3. O ESSENZA EM 3 FATOS — três colunas com cota numerada: "3 apartamentos por andar" · "Elevador e hall decorado" ·
    "Acabamento entregue: porcelanato, gesso, churrasqueira a carvão". Cada fato puxa do config; se não confirmado, some.
 4. PLANTAS (teaser) → leva a /essenza-residence/plantas.
 5. OBRA (teaser) — vídeo obra-laje-loop.mp4 (muted, loop, playsinline, preload=none, só toca quando visível e se não
    houver reduced-motion/Save-Data; poster sempre) + último marco do diário.
 6. LOCALIZAÇÃO (teaser) — still drone-ituporanga-ate-essenza.jpg + endereço.
 7. A ELEVA (teaser) — "De Aurora para Ituporanga." + CNPJ + link.
 8. CTA final sobre --navy com linha --led.

TRILHO DE COTA: régua vertical fixa à direita (desktop ≥ 1024 px), 1px, com marcas por seção e rótulo
Plex Mono da seção atual ("▽ 2º PAV. · Plantas"); clicável (navegação). Mobile: some — vira um indicador fino no topo.
Transições: reveal por máscara horizontal (linha que passa), stagger curto; nada de fade-up genérico em tudo.

ACEITE: nenhuma frase com superlativo; todo texto factual rastreável ao config; trilho acessível (nav com aria-current);
capturas 390/1440 da home inteira (role a página de verdade antes de capturar, para os reveals dispararem).
Commit: "feat: home com trilho de cota".
```

---

## PROMPT 4 — Página do empreendimento (página GEO principal)

```
/essenza-residence:
 - Abertura: fachada-perspectiva-crepusculo.jpg + nome + status "Em obra" + endereço + <AvisoLegal> completo.
 - FICHA TÉCNICA em tabela semântica (<table>, <th scope>): endereço, incorporadora (Eleva, CNPJ), registro da
   incorporação + cartório, pavimentos, unidades por andar, total de unidades, tipologias, vagas, elevador,
   áreas comuns, previsão de entrega. Campos 'aviso' aparecem com "a confirmar" só no dev; em produção somem.
 - ÁREAS COMUNS: galeria editorial (não carrossel genérico) — hall-entrada, hall-elevador, circulacao-interna,
   salao-de-festas-gourmet, espaco-kids — todas <ImagemRender> com legenda legal. Frames são 720×1280: use em
   composições verticais/colunas, nunca esticados full-width no desktop (qualidade B).
 - ACABAMENTOS: lista do config + "conforme memorial descritivo".
 - FILME: botão "Assistir ao filme (1 min 34 s)" abre <dialog> com essenza-filme-oficial.mp4 (preload=none).
 - FAQ (6–8 perguntas factuais, respostas SÓ com dados confirmados; perguntas sem resposta confirmada não entram):
   Onde fica? · Quantos apartamentos por andar? · Quais as tipologias? · Tem elevador? · Qual o registro da incorporação?
   · Quem vende? · Como agendar visita?
 - CTA contextual linkWhatsApp('empreendimento').

ACEITE: HTML legível sem CSS (ordem lógica); tabela passa no axe; capturas 390/1440.
Commit: "feat: página Essenza Residence".
```

---

## PROMPT 5 — Plantas: explorador na fachada + página por tipologia

```
/essenza-residence/plantas:
 1. EXPLORADOR NA FACHADA: a fachada master com os 3 pavimentos-tipo como faixas interativas (usar cotasFachada).
    Hover/foco/toque em um andar destaca a faixa (linha --led nas bordas) e mostra o painel do andar:
    três cartões Final 01 (frente) / Final 02 (fundos) / Final 03 (fundos) com programa, área privativa aproximada,
    vagas. Teclado: setas sobem/descem andar; Enter abre a tipologia. Sem disponibilidade por unidade (não temos dado).
 2. PLANTA DO PAVIMENTO: plantas/pavimento-tipo-v2-principal.jpg com hotspots (SVG por cima) delimitando
    Final 01 / 02 / 03; clique leva à página da tipologia. Componente aceita trocar a imagem por planta em alta/vetor
    depois sem mexer no código (só no config). NÃO usar pavimento-tipo-v1-lancamento.jpg (conflito).
 3. /essenza-residence/plantas/final-01 | final-02 | final-03 (03 reaproveita 02 espelhado, com aviso "planta espelhada"):
    nome, posição, programa, tabela de ambientes com áreas "≈" e o selo "áreas aproximadas lidas da planta de divulgação
    — confirmar no memorial/contrato" enquanto status = aviso; CTA linkWhatsApp('planta:final-0X'); <AvisoLegal>.

ACEITE: navegação 100% teclado; leitor de tela anuncia andar/tipologia; nenhuma área sem "≈"/"aproximada";
capturas 390/1440 do explorador com um andar ativo. Commit: "feat: explorador de plantas".
```

---

## PROMPT 6 — Diário de obra em corte

```
/obra:
 - O diário vira um CORTE EM ELEVAÇÃO do prédio (SVG desenhado em código, linhas finas): fundação → térreo → 1º →
   2º → 3º → cobertura. Cada marco do config é uma "laje" com data (Plex Mono) e, se houver, foto.
   O trecho já executado fica em traço cheio; o futuro, tracejado. Estágio atual destacado com <Cota>.
 - Fotos: obra/*.jpg (sem pessoas reais, exceto se autorizacao=true no manifest — hoje NENHUMA autorizada).
 - Vídeos curtos obra-fundacao-loop.mp4 e obra-laje-loop.mp4 como "janelas" no corte (só quando visíveis).
 - Link "Acompanhe semanalmente no Instagram".
 - Dados em JSON/TS para a Eleva atualizar: documentar em docs/COMO_ATUALIZAR_OBRA.md (adicionar marco = 1 objeto).

ACEITE: datas formatadas pt-BR; nenhuma previsão de entrega exibida sem confirmação; capturas 390/1440.
Commit: "feat: diário de obra em corte".
```

---

## PROMPT 7 — Localização

```
/localizacao:
 - Vídeo drone-chegada-essenza.mp4 (vertical) em coluna + texto; desktop: composição lado a lado com ituporanga-por-do-sol.jpg.
   (Imagens da cidade: origem PENDENTE — marcar no manifest; se não autorizadas, trocar por foto própria depois.)
 - Mapa: imagem estática leve (gerada no build ou SVG desenhado) com o pino da Rua Canadá, 524 + botão
   "Abrir no Google Maps" (link de busca pelo endereço). Nada de iframe pesado no carregamento.
 - Pontos próximos: componente pronto, porém VAZIO até a Eleva mandar a lista oficial com distâncias (status aviso).
   Proibido estimar distância.
 - Contexto curto e factual de Ituporanga (Alto Vale do Itajaí; 26.525 hab., Censo 2022; Capital Nacional da Cebola),
   com fonte IBGE no rodapé da seção.

ACEITE: sem script de mapa de terceiros no carregamento; capturas 390/1440. Commit: "feat: localização".
```

---

## PROMPT 8 — A Eleva, Contato, privacidade

```
/a-eleva: "De Aurora para Ituporanga." Texto curto: incorporadora de Aurora/SC, CNPJ, foco atual no Essenza,
proposta de acompanhar a obra de perto (lastro: diário). Sócios: componente pronto e desligado (opcional).
/contato: WhatsApp (botão principal), formulário curto (nome, WhatsApp, interesse: Final 01/02/03/visita/outro,
mensagem) que monta a mensagem e abre linkWhatsApp — sem backend, sem guardar dado. Checkbox de consentimento
NÃO pré-marcado + link para /privacidade. Horário e e-mail: só se confirmados. Sede com endereço.
/privacidade: política simples LGPD (controlador = Eleva, CNPJ; finalidade; sem armazenamento no site;
cookies/analytics só após consentimento — banner mínimo, opção "Recusar" com o mesmo peso de "Aceitar").
Botão flutuante de WhatsApp discreto (símbolo + "Consultar"), escondido enquanto a entrada roda e nas páginas que
já têm barra fixa (plantas: barra inferior "Final 0X · Consultar").

ACEITE: formulário acessível (labels, erros com aria-live); nenhum dado sai do navegador além do wa.me;
capturas 390/1440. Commit: "feat: a Eleva, contato e privacidade".
```

---

## PROMPT 9 — SEO / GEO

```
1. Títulos/descrições únicos por página. Home: "Essenza Residence · Apartamentos em Ituporanga/SC | Eleva Empreendimentos".
2. JSON-LD: Organization (Eleva, CNPJ em identifier, endereço da sede, sameAs = Instagram) +
   ApartmentComplex/Residence (Essenza: endereço, geo se confirmado, amenityFeature dos diferenciais confirmados,
   numberOfAccommodationUnits só se confirmado) + FAQPage na página do empreendimento + BreadcrumbList.
   Offer SOMENTE se MOSTRAR_PRECOS=true. PROIBIDO AggregateRating/Review.
3. llms.txt e /essenza-residence.md (versão texto limpa da ficha técnica para IAs), sitemap.xml, robots.txt,
   canonical, OG/Twitter com fachada-perspectiva-crepusculo.jpg 1200×630 (recorte gerado no build) + logo.
4. Desambiguação de marca: em todo title/description/schema usar "Eleva Empreendimentos · Ituporanga/SC";
   rodapé com CNPJ.
5. Gerar docs/GOOGLE_BUSINESS_PROFILE.md com os textos prontos para a ficha (nome, categoria "Incorporadora",
   descrição factual, horário PENDENTE, fotos sugeridas do kit).

ACEITE: Rich Results Test sem erros (rodar localmente com o validador de schema), sem warnings de AggregateRating,
llms.txt só com dados confirmados. Commit: "feat: SEO/GEO".
```

---

## PROMPT 10 — Performance, acessibilidade, compliance final

```
1. Lighthouse mobile e desktop em todas as páginas → ≥ 95 em tudo. Corrigir até passar. Registrar em docs/QA.md.
2. axe + navegação só teclado + leitor de tela (VoiceOver/NVDA roteiro curto) em home, plantas e contato.
3. Varredura de compliance (script scripts/compliance.mjs que falha o build):
   - toda página com o Essenza contém o texto de incorporação COM cartório;
   - toda <img> de render tem legenda legal;
   - nenhuma ocorrência de: "garantid", "melhor ", "único", "últimas unidades", "imperdível", "valorização";
   - nenhum preço se MOSTRAR_PRECOS=false; nenhuma área sem "≈"/"aproximad" enquanto status=aviso;
   - nenhum wa.me fora de whatsapp.ts; nenhuma imagem com pessoasReais=true e autorizacao≠true.
4. Revisão "cara de IA": nada de gradiente roxo, cards com sombra genérica, emoji, ícone decorativo sem função,
   seções todas iguais. Cada seção deve ter composição própria ancorada na grade e na cota.
5. Capturas finais 390/1440 de TODAS as páginas + GIF/MP4 curto da entrada para o João aprovar.

ACEITE: build de produção só passa quando o cartório for preenchido (comportamento esperado — documentar).
Commit: "chore: QA, compliance e performance".
```

---

## CHECKLIST DE ENTREGA AO CLIENTE (quando tudo passar)
- [ ] Cartório confirmado → build de produção liberado
- [ ] Quadro de áreas e plantas oficiais trocados no config (status → confirmado)
- [ ] Renders originais em alta substituindo os frames de vídeo
- [ ] Previsão de entrega (se autorizada)
- [ ] Domínio definido + Google Business Profile criado
- [ ] Autorização de imagem (se usar pessoas reais)
- [ ] Origem das imagens da cidade confirmada
