# ELEVA EMPREENDIMENTOS — Investigação do cliente e direção do site (ultra premium)

> WAXLO · 18/12/2026 · status: pesquisa concluída · repositório recebido e mapeado (ver ELEVA_MAPA_MIDIA.md)
> Regra: nada inventado. **PENDENTE** = pedir à Eleva. **CONFLITO** = fontes divergem, confirmar.

---

## 0. Resumo executivo (o que importa em 30 segundos)

1. **Empresa nova e enxuta.** CNPJ aberto em 16/07/2025, sede rural em Aurora/SC e um único empreendimento: o **Essenza Residence**, em Ituporanga. O site não vende "a construtora com 20 anos". Vende **um prédio só, bem feito, acompanhado de perto**. Isso é um ativo, não uma fraqueza.
2. **Presença digital fraca.** Só tem o Instagram (26 posts, ~857 seguidores). Não tem site nem ficha no Google Maps. O nome "Eleva" colide com pelo menos 3 empresas homônimas no Google. O **domínio elevaempreendimentos.com.br é de outra empresa (Jaboticabal/SP)**.
3. **A IA do Google já cita o Essenza**, mas como *"planta mais compacta, ticket inicial menor"* frente ao Millennium Park (D.Schmitt). Hoje a narrativa é dos outros. O site e o GEO precisam reposicionar: **boutique, poucas unidades por andar, acabamento entregue**, sempre só com fatos confirmados.
4. **Obrigação legal crítica (Lei 4.591/64, art. 32 §3º).** O número do registro da incorporação **e o cartório** têm que aparecer em todo anúncio. O número já temos (R-12-33.449); o cartório é provável mas está **PENDENTE de confirmação**.
5. **Preço: CONFLITO.** Um material cita "a partir de R$ 599.000", mas os anúncios ativos das imobiliárias vão de R$ 690 mil a R$ 730 mil. O site sai com um switch `MOSTRAR_PRECOS` desligado por padrão.

---

## 1. A empresa

| Campo | Dado | Fonte |
|---|---|---|
| Razão social | Eleva Empreendimentos LTDA | cnpj.biz (Receita) |
| CNPJ | 61.764.942/0001-30 | cnpj.biz |
| Abertura | 16/07/2025 | cnpj.biz |
| Porte / natureza | EPP · Sociedade Empresária Limitada | cnpj.biz |
| Capital social | R$ 600.000,00 | cnpj.biz |
| Sede (matriz) | Comunidade Nova Itália, 4405 — Bairro Nova Itália, Aurora/SC — CEP 89186-000 | cnpj.biz |
| CNAE principal | 41.20-4-00 Construção de edifícios | cnpj.biz |
| CNAEs secundários | 41.10-7-00 **Incorporação de empreendimentos imobiliários**; 68.10-2-01 compra e venda de imóveis próprios; 68.10-2-02 aluguel de imóveis próprios; 68.10-2-03 loteamento de imóveis próprios | cnpj.biz |
| Sócios | **Jaison Roberto Hillesheim** (sócio-administrador) · **Paulo Eduardo Defrein** (sócio) | cnpj.biz (QSA) |
| Telefone | (47) 98823-3229, mesmo número do WhatsApp da bio (Receita mostra 98823-****) | Instagram + cnpj.biz |
| E-mail | mascarado na Receita · **PENDENTE** | — |
| Dívida ativa PGFN | nenhuma encontrada | cnpj.biz |
| Instagram | @elevaempreendimentos · 26 posts · ~857 seguidores · sem destaques | Instagram |
| Site / domínio | **não tem**. elevaempreendimentos.com.br e o DDD (16) são de homônima em Jaboticabal/SP. **Não usar.** | pesquisa anterior + Google Maps |
| Google Maps | **sem ficha** para a Eleva de Aurora/Ituporanga nem para o Essenza (checado hoje) | Google Maps |

**Sobre os sócios:** não há nada público além do QSA (sem LinkedIn nem matéria). **Não citar nome, idade nem trajetória dos sócios no site sem autorização.** Se quiserem uma seção "Quem está por trás", pedir foto, minibio e autorização (PENDENTE).

### Homônimos no Google (risco de confusão de marca)
- **ELEVA – Engenharia & Construção:** 5,0 (24 avaliações), construtora, outra empresa.
- **Eleva Empreendimentos:** R. Mimi Alemagna, 306, tel. (16) 2020-0060. É a empresa de Jaboticabal/SP.
- **ELEVA Construtora & Incorporadora:** Ed. Illuminato, R. Gen. Osório, 319, sl. 106, tel. (49) 99936-4821. Outra empresa, DDD 49.

→ No site, no título SEO e no schema, sempre usar **"Eleva Empreendimentos · Ituporanga/SC"**, com CNPJ no rodapé e `sameAs` apontando só para o Instagram correto.

---

## 2. O produto: Essenza Residence

### 2.1 Dados confirmados

| Campo | Dado | Fonte |
|---|---|---|
| Endereço | Rua Canadá, 524 — Jardim América (anunciado como "Centro"), Ituporanga/SC — CEP 88400-000 | anúncios + CNO |
| CNO da obra | 900269481673 | cadastro CNO |
| Área construída (CNO) | 1.192 m² | CNO |
| Registro da incorporação | **R-12-33.449** (registro 12 na matrícula 33.449) | anúncios das imobiliárias |
| Cartório | provavelmente o **Ofício de Registro de Imóveis de Ituporanga** · **PENDENTE: confirmar com a Eleva o nome exato da serventia** | inferência (comarca) |
| Fachada | contemporânea, com **pele de vidro** | Instagram + anúncios |
| Áreas comuns | elevador · salão de festas mobiliado · espaço kids/playground · hall de entrada mobiliado e decorado · lavabo nas áreas comuns | anúncios |
| Unidades | living integrado · churrasqueira a carvão · porcelanato nas áreas sociais · laminado nas áreas íntimas · forro de gesso | anúncios |

### 2.2 Tipologias (deduzidas dos anúncios; **confirmar na planta oficial**)

| Final | Área privativa | Programa | Vagas |
|---|---|---|---|
| 01 | ~110 m² | 2 suítes + 1 dormitório | 2 |
| 02 e 03 | ~82 m² | 1 suíte + 1 dormitório · 2 banheiros | 1 coberta |

- **Atualização (renders do repo):** térreo com garagem em pilotis + portaria e **3 pavimentos-tipo com 3 apartamentos cada**, o que dá **9 unidades** (provável). A planta do vídeo oficial confirma Final 01 de frente e Finais 02/03 espelhados ao fundo. Confirmar com a Eleva o total e se há cobertura diferenciada. Os posts falam em "primeira laje" e "segunda laje" sem dar o total.
- Áreas total e privativa oficiais por unidade: **PENDENTE** (pedir quadro de áreas da NBR 12.721).

### 2.3 Preços encontrados (**não publicar sem confirmar**)

| Unidade | Valor | Fonte |
|---|---|---|
| 101 | sob consulta | Realiza Imobiliária |
| 102 / 103 | R$ 690.000 | Sebold Imóveis (post colado pelo João) |
| 202 | R$ 710.000 | imobiliária parceira |
| 302 / 303 | R$ 730.000 (fundos) | imobiliária parceira |
| "a partir de" | R$ 599.000 | material de nov/2026 citado no levantamento · **CONFLITO** |

Recomendação: o site **não mostra preço por padrão**. Fica o CTA "Consultar disponibilidade e condições". Se a Eleva quiser preço, exibir "a partir de R$ X · tabela de [mês/ano] · sujeito a alteração e disponibilidade" (CDC art. 30/31 vincula a oferta) e índice de correção (CUB/SC, a confirmar).

### 2.4 Linha do tempo da obra (Instagram, fatos datados, ótimo para o site)

| Data | Marco |
|---|---|
| jan/2026 | Lançamento nas redes: "Projetos que elevam o seu jeito de viver" + renders |
| fev/2026 | Posts de entrada e texturas da fachada |
| 06/05/2026 | Sapatas concretadas |
| 14/05/2026 | Hall de entrada e planta |
| 09/06/2026 | Concretagem do 1º pavimento (#PisoPolido) |
| 17/06/2026 | Manifesto: "Mais do que construir um residencial…" |
| 27/06/2026 | Tour dos aptos 101, 201 e 301 ("mobiliário meramente ilustrativo") |
| 14/07 e 05/08/2026 | Localização: supermercados, restaurantes, farmácias, posto |
| 18/08/2026 | Visita do 1º ano do Colégio Galileu à obra (post com mais engajamento, 132 curtidas) |
| 16/09/2026 | Vigotas |
| 24/09/2026 | Primeira laje (82 curtidas) |
| 11/11/2026 | Pilares do 2º pavimento |
| 19/11/2026 | Reel em collab com a HIT Imóveis (visita na obra) |
| 25/11/2026 | "Black da Realiza" (25 a 28/11) com a Eleva como parceira |
| 15/12/2026 | "Cumprir o cronograma previsto para 2026… concretagem da segunda laje" |

- **Previsão de entrega: PENDENTE** (não aparece em lugar nenhum).
- Os posts com mais engajamento são os de **gente e obra real** (escola visitando, laje), não os renders. Isso orienta o site: transparência de obra vale mais que render bonito.

---

## 3. Canais de venda (corretores parceiros)

| Imobiliária | Endereço | Contato | Observação |
|---|---|---|---|
| Sebold Imóveis | Av. Dep. Albino Zeni, 336, sala 02, Centro | central (47) 3533-5200 / 5203 · corretores Jackson (47) 9 8832-6909, Luís Sebold (47) 9 9244-8205, Luís Mees (47) 9 9116-0853, Willian (47) 9 9963-6645 | post de R$ 690 mil |
| Realiza Imobiliária | R. Emílio Altemburg, 150 | (47) 3300-0398 · realiza.imb.br (cód. 2621918) | 5,0 no Google (33) · Black da Realiza |
| Invest Imobiliária | R. Emílio Altemburg, 332, sala 05 | (47) 3533-3818 · cód. 2903 | 4,3 no Google (67) |
| HIT Imóveis | R. Emílio Altemburg, 82 | (47) 3533-3636 · @hitimoveis | 4,9 no Google (253), a mais forte da cidade · collab no reel |

**Decisão para a Eleva (PENDENTE):** o lead do site vai para quem?
- **A)** WhatsApp direto da Eleva (47 98823-3229). A Eleva distribui aos corretores. Recomendado: um número, controle total e lead medido.
- **B)** Página "Onde comprar" com as imobiliárias parceiras e o CRECI de cada uma. Só com autorização e CRECI confirmado.
- **C)** Os dois: CTA principal na Eleva e lista de parceiros no rodapé da página do empreendimento.

Se citar corretor ou imobiliária, o CRECI é obrigatório (Res. COFECI 1.065/2007). **CRECIs: PENDENTE.**

---

## 4. Contexto de mercado

### 4.1 Ituporanga
- 26.525 habitantes (Censo 2022), 336,6 km², Alto Vale do Itajaí. Gentílico ituporanguense. Aniversário em 14/02.
- PIB per capita de R$ 54.630 (2021).
- **"Capital Nacional da Cebola"**: cerca de 30% da produção nacional; sedia a Expofeira Nacional da Cebola. É uma cidade agro com renda concentrada e comprador local, muitas vezes de família produtora, que quer **morar no centro com praticidade** ou **investir**.
- A sede da Eleva fica em Aurora, município vizinho no Alto Vale. Usar isso como origem ("de Aurora para Ituporanga"), sem números não verificados.

### 4.2 Concorrência direta (Modo IA do Google, consulta de hoje)

| Empreendimento | Incorporadora | Bairro | Produto | Status / preço |
|---|---|---|---|---|
| Edifício Millennium Park | Grupo D.Schmitt | Centro | 90,5 a 227 m² · 2 e 3 suítes · 766 m² de lazer | em obras · sob consulta |
| Home Club Canela | DSZ (Grupo D.Schmitt) | Centro | 60,98 e 77,82 m² · clube com +480 m² de lazer · 2 elevadores | a partir de R$ 439 mil |
| Home Club Panorama | não informada | N. Sra. de Fátima | 68,56 a 86,80 m² | em comercialização |
| Residencial Rubi 2 | não informada (Sebold anuncia) | Faxinal Vila Nova | 79 m² · 2 vagas cobertas | entrega dez/2027 |
| (residencial/comercial) | GNG Incorporadora | R. Pref. Vânio Colasso de Oliveira, 45 | — | em construção |

**Leitura estratégica:**
- A D.Schmitt domina com site próprio e dois produtos (alto padrão grande + clube compacto). O Essenza fica **no meio**: não compete em lazer (não tem clube) nem em metragem máxima.
- O território livre é **"boutique"**: poucas unidades por andar, prédio pequeno, acabamento entregue (porcelanato, gesso, churrasqueira a carvão), hall decorado e uma incorporadora que mostra a obra semana a semana.
- **GEO:** hoje a IA descreve o Essenza como "compacto, ticket menor". O site precisa de uma página do empreendimento com fatos estruturados (tipologias, áreas, acabamentos, registro, status de obra, perguntas frequentes) para a IA passar a citar *esses* fatos.

---

## 5. Jurídico e compliance (checklist do site)

1. **Lei 4.591/64, art. 32 §3º.** Em todas as páginas que anunciam o Essenza (home, página do empreendimento, cada planta, rodapé, materiais para download): *"Incorporação registrada sob R-12-33.449, matrícula 33.449, no [Ofício de Registro de Imóveis de Ituporanga/SC — PENDENTE confirmar]."*
2. **Renders e decorados:** a legenda "Imagens meramente ilustrativas. Mobiliário, paisagismo e acabamentos de decoração não fazem parte do contrato" vai em toda imagem de render e tour (eles já usam "mobiliário meramente ilustrativo" no Instagram).
3. **Memorial descritivo prevalece:** colocar "As especificações seguem o memorial descritivo registrado" junto à lista de acabamentos.
4. **Preço (CDC):** só com data da tabela, condições e "sujeito à disponibilidade". Sem "últimas unidades" ou "esgotando" sem prova.
5. **Áreas:** sempre "área privativa aproximada" até termos o quadro NBR 12.721.
6. **Corretores:** CRECI de cada um se forem citados.
7. **LGPD:** formulário com finalidade explícita, link de privacidade e sem pré-marcar consentimento.
8. **Sem AggregateRating** (padrão WAXLO). A Eleva não tem avaliações de qualquer forma.
9. **Não usar "entrega garantida", "valorização garantida" nem "melhor de Ituporanga".**

---

## 6. Direção do site: ULTRA PREMIUM

### 6.1 O que aprendi das referências (vistas hoje)
- **rituaali.com.br:** o forte é a **entrada**. Vídeo full-bleed com takes trocando em dissolve, tipografia caixa-alta fina e leve, nav translúcida, quase nenhum texto. Ponto fraco: é bonita mas genérica, a entrada não conta nada. **Vamos superar com uma entrada que tem significado** (ver 6.3).
- **jonathansilveiraimoveis.com.br:** escuro + dourado, headline grande com palavra destacada, faixa de números, filtros em pílula e cards grandes. Bem executado, mas **preto/dourado virou clichê do mercado imobiliário**. Usar só a lógica de conversão (CTA de WhatsApp sempre visível, prova numérica, filtro claro) e **não** a estética.

### 6.2 Posicionamento e voz
- **Promessa:** "Um prédio só. Feito com atenção de quem assina cada laje." (rascunho, a validar)
- Tom sóbrio, arquitetônico, com frases curtas, sem superlativo e sem "sonho da casa própria".
- O nome da marca já dá o conceito: **Eleva → elevação → cota de nível**.

### 6.3 Assinatura visual única: **"A COTA"**
Vem do desenho técnico de arquitetura: o símbolo de cota de nível (▽ +0,00) que marca a altura de cada piso num corte.
- **Entrada (melhor que a da Rituaali):** tela cor de concreto. Uma linha fina de nível aparece embaixo com a etiqueta `▽ +0,00 · Rua Canadá, 524`. A linha **sobe** e, ao subir, revela a fachada (clip-path) piso a piso: Térreo → 1º → 2º → 3º… Os rótulos de pavimento acendem em monoespaçada. No topo, a linha vira o fio da nav. Dura cerca de 2,2 s, é pulável e pode ser desligada (`prefers-reduced-motion` mostra o estado final). **Contagem só de pavimentos reais (PENDENTE total)**, nunca alturas em metros inventadas.
- **Trilho de cota no scroll:** uma régua vertical fina à direita marca a "altura" em que a pessoa está no site (seção = pavimento). É navegação e assinatura ao mesmo tempo.
- **Diário de obra como corte do prédio:** a linha do tempo (2.4) desenhada como um corte em elevação. Cada marco é uma laje com data. Mostra o estágio real e é atualizável por JSON.
- **Explorador de plantas na fachada:** passar o mouse ou tocar num andar da fachada destaca as unidades 01/02/03 → abre a planta com área, programa, vagas e posição (frente/fundos). Depende das plantas humanizadas (PENDENTE).
- **Proibido** (já usado em outros sites): A Contraforma, A Fresta, O Degradê, O Florescer, Linha da Vida, A Curva, A Coluna, Luz de Treino, Verbete, O Fiel, Edição Todalinda; navy + areia, terracota, preto + dourado.

### 6.4 Paleta (provisória, a ajustar com o logo)
Vem dos materiais reais do prédio: concreto, vidro, piso polido.
- `--concreto` #D8D5CF (fundo principal, claro e mineral)
- `--grafite` #1F2120 (texto e seções escuras)
- `--vidro` #7F948D (verde-acinzentado da pele de vidro, acento frio)
- **Atualização com o logo:** `--navy` #030B27 e `--azul` #1E327A vêm do logo; `--led` #C9A46A só em linhas finas, como as fitas de LED da fachada
- Branco-gelo #F4F3F0 para respiro. Contraste AA conferido no build.

### 6.5 Tipografia (nenhuma usada antes pela WAXLO)
- **Display:** *Gambetta* (Fontshare, licença ITF Free Font License, uso comercial liberado), serifada contemporânea e editorial.
- **Texto/UI:** *Switzer* (Fontshare), grotesca neutra e precisa.
- **Cotas e dados técnicos:** *IBM Plex Mono*, só em rótulos de nível, áreas e datas.
- Self-hosted, subset latin, `font-display: swap`, preload só do display.
- Fora (já usadas): Inter Tight, Newsreader, Marcellus, Hanken, Figtree, Schibsted, Instrument Serif, Gloock, Fraunces, Cormorant, Urbanist, Sora, Geist, Albert Sans, Libre Franklin, Spectral, Jost, Manrope, Bodoni, Outfit, Mulish, Libre Caslon, EB Garamond, DM Serif/Sans, Bellefair, Archivo, Source Serif, Literata, Young Serif, Onest, Playfair, Italiana, Crimson.

### 6.6 Mapa do site
```
/                          Home: entrada "A Cota" → manifesto → Essenza em 3 fatos → plantas → diário de obra → localização → a Eleva → CTA
/essenza-residence         Página do empreendimento (página GEO principal): ficha técnica, tipologias, acabamentos, áreas comuns, registro, FAQ
/essenza-residence/plantas/[final-01|final-02|final-03]   uma página por tipologia (planta, áreas, posição, CTA)
/obra                      Diário de obra completo (JSON atualizável: data, marco, foto, legenda)
/localizacao               Rua Canadá, 524: mapa estático leve + distâncias a pé/de carro (só as medidas de verdade, PENDENTE lista)
/a-eleva                   Quem somos: Aurora → Ituporanga, CNPJ, proposta (sócios só com autorização)
/contato                   WhatsApp, formulário (LGPD), horário (PENDENTE), sede
/privacidade
llms.txt · sitemap · robots
```

### 6.7 Conversão
- CTA principal: **"Consultar disponibilidade"** → WhatsApp com mensagem pré-preenchida por contexto ("Olá! Vi a planta final 01 do Essenza Residence no site e quero saber disponibilidade.").
- CTA secundário: **"Agendar visita à obra"**. O destino é configurável (WhatsApp | link externo | API), o mesmo bloco dos outros sites.
- Botão flutuante discreto no mobile e barra fixa inferior só nas páginas de planta.
- Download do book/memorial em PDF em troca de nome + WhatsApp (opcional, com LGPD), só se a Eleva fornecer o PDF.
- Eventos de clique (WhatsApp por origem, visualização de planta) prontos para GA4/Meta Pixel, com consentimento.

### 6.8 SEO / GEO
- Título da home: "Essenza Residence · Apartamentos em Ituporanga/SC | Eleva Empreendimentos".
- Schema: `Organization` (Eleva, CNPJ, sede, sameAs Instagram) + `Residence`/`ApartmentComplex` (Essenza, endereço, geo, amenidades) + `Offer` **só se** houver preço confirmado + `FAQPage`. **Sem AggregateRating.**
- Um FAQ factual na página do empreendimento: quantas suítes, vagas, elevador, registro da incorporação, previsão de entrega (PENDENTE), quem vende.
- llms.txt com a ficha técnica limpa para a IA citar fatos corretos.
- **Google Business Profile:** criar a ficha "Eleva Empreendimentos" (sede, Aurora) e/ou "Essenza Residence – Plantão de vendas" (se houver plantão na obra). É a peça que falta para aparecer no Maps e nas IAs.
- **Domínio:** o .com.br principal está tomado. Sugestões: `essenzaresidence.com.br`, `elevaituporanga.com.br`, `elevaempreendimentos.sc`… **checar disponibilidade no registro.br (PENDENTE)**. Recomendo um domínio de marca da Eleva com `/essenza-residence` dentro, para servir aos próximos empreendimentos.

### 6.9 Stack e orçamento técnico (padrão WAXLO)
- Astro estático, TS strict, pnpm; ilhas mínimas (entrada, explorador de plantas, trilho de cota). Sem GSAP/Lenis; animações em CSS + Web Animations API.
- Config tipada com o estado de cada dado (confirmado/opcional/bloqueante/aviso). **O build falha sem registro + cartório** quando há anúncio do Essenza.
- `media.manifest.json`, AVIF/WebP responsivo, vídeo da obra em loop curto (≤ 1,5 MB, poster AVIF) e lazy.
- Metas: LCP < 2 s (o hero é imagem otimizada; a animação da entrada não bloqueia o LCP), Lighthouse ≥ 95/100, AA.

---

## 7. Pendências para pedir à Eleva (lista pronta para mandar)

**Bloqueantes (sem isso não publica):**
1. Nome exato do cartório onde está registrada a incorporação R-12-33.449.
2. Quadro de áreas oficial (privativa/total por unidade) e **número total de pavimentos e unidades**.
3. Plantas humanizadas (PNG/PDF) de cada tipologia.
4. Renders em alta resolução (fachada dia/noite, hall, salão, kids, living, suíte).
5. Logo em vetor (AI/SVG/PDF) ou no melhor arquivo disponível. A WAXLO vetoriza se precisar.
6. Decisão do canal de lead: Eleva direto, imobiliárias ou os dois.

**Importantes:**
7. Previsão de entrega (mês/ano) e se podemos publicá-la.
8. Tabela de preços vigente e se querem preço no site (resolve o CONFLITO 599 mil × 690–730 mil).
9. Memorial descritivo (para a lista de acabamentos sair fiel).
10. Valor estimado de condomínio (opcional).
11. Arquiteto/escritório do projeto e autorização para citar.
12. Horário de atendimento e se há plantão/visita à obra (e como agendar).
13. E-mail comercial.
14. Fotos e vídeos brutos da obra (sapatas, lajes, visita do Colégio Galileu, com autorização de imagem das pessoas, principalmente menores).
15. Sócios: querem aparecer? Foto + minibio + autorização.
16. CRECIs das imobiliárias parceiras, se forem citadas.
17. Domínio preferido (ver 6.8).
18. Próximos empreendimentos previstos (para o site já nascer pronto para N empreendimentos).

---

## 8. Próximo passo da WAXLO
Com o repositório montado (mídias + logo):
1. `ELEVA_MAPA_MIDIA.md`: inventário, qualidade e destino de cada arquivo.
2. Logo vetorizado (SVG: principal, mono, negativo, símbolo) + imagem de comparação.
3. `ELEVA_PACOTE_PROMPTS_CODE.md`: um prompt por sessão/commit, critérios de aceite, capturas em 390/1440, compliance final (Lei 4.591, CDC, LGPD).

---

### Fontes
- cnpj.biz: Eleva Empreendimentos LTDA, CNPJ 61.764.942/0001-30 (QSA, CNAEs, endereço)
- Instagram @elevaempreendimentos (26 posts, legendas lidas uma a uma)
- Anúncios do Essenza: Sebold Imóveis (texto enviado pelo João), Realiza Imobiliária (realiza.imb.br), Invest Imobiliária
- Google Maps (busca "Eleva Empreendimentos Ituporanga", 18/12/2026)
- Google Modo IA ("apartamento alto padrão Ituporanga lançamento incorporadora", 18/12/2026), citando dschmitt.com.br, Sebold e Instagram
- IBGE Cidades: Ituporanga/SC
- Lei 4.591/1964, art. 32 §3º · CDC arts. 30, 31 e 37 · Res. COFECI 1.065/2007
- sistemafederal.com.br (indício do Ofício de Registro de Imóveis de Ituporanga, fonte fraca, confirmar)
- Referências visuais: rituaali.com.br e jonathansilveiraimoveis.com.br (vistas em 18/12/2026)
