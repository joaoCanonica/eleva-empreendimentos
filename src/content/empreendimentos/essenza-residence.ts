import type { EmpreendimentoInput } from '../schema';

/**
 * ESSENZA RESIDENCE — fonte da verdade do empreendimento.
 * Status: ver src/config/tipos.ts. Nunca preencher com dado inventado.
 */
export const essenza = {
  slug: 'essenza-residence',
  nome: 'Essenza Residence',
  endereco: { v: 'Rua Canadá, 524 — Jardim América, Ituporanga/SC — CEP 88400-000', s: 'confirmado' },
  geo: { v: null, s: 'aviso' }, // pegar lat/lng exata com a Eleva
  cno: { v: '900269481673', s: 'confirmado' },
  areaConstruidaCNO: { v: 1192, s: 'confirmado' }, // m²
  incorporacao: { v: { registro: 'R-12-33.449', matricula: '33.449' }, s: 'confirmado' },
  // PENDENTE — provável "Ofício de Registro de Imóveis de Ituporanga/SC". NÃO preencher sem confirmação documental.
  // Lei 4.591/64 art. 32 §3º: sem cartório, o build de produção falha.
  cartorio: { v: null, s: 'bloqueante' },
  pavimentos: { v: { terreo: 'garagem em pilotis + portaria', tipo: 3 }, s: 'aviso' }, // pelos renders; confirmar
  unidadesPorAndar: { v: 3, s: 'aviso' },
  totalUnidades: { v: 9, s: 'aviso' }, // inferido 3×3; confirmar
  previsaoEntrega: { v: null, s: 'aviso' }, // PENDENTE
  status: { v: 'em obra', s: 'confirmado' },
  arquitetura: { v: null, s: 'opcional' }, // PENDENTE autorização
  diferenciaisComuns: {
    v: [
      'Fachada contemporânea com pele de vidro',
      'Elevador',
      'Hall de entrada mobiliado e decorado',
      'Salão de festas mobiliado',
      'Espaço kids / playground',
      'Lavabo nas áreas comuns',
    ],
    s: 'confirmado',
  },
  acabamentos: {
    v: ['Living integrado', 'Churrasqueira a carvão', 'Porcelanato nas áreas sociais', 'Piso laminado nas áreas íntimas', 'Forro de gesso'],
    s: 'confirmado',
  },
  tipologias: [
    {
      id: 'final-01',
      nome: 'Final 01',
      posicao: { v: 'frente', s: 'confirmado' }, // semente
      programa: { v: '2 suítes + 1 dormitório', s: 'confirmado' },
      areaPrivativaAprox: { v: 110, s: 'aviso' },
      vagas: { v: 2, s: 'aviso' },
      ambientes: {
        v: [
          ['Sala TV/jantar', '≈16,16 m²'],
          ['Cozinha', '≈10,00 m²'],
          ['Suíte', '≈16 m²'],
          ['Suíte', '≈15,56 m²'],
          ['Dormitório', null],
          ['BWC', '≈6,00 m²'],
          ['BWC', '≈5,88 m²'],
          ['Lavação', '≈4,64 m²'],
        ],
        s: 'aviso',
      },
    },
    {
      id: 'final-02',
      nome: 'Final 02',
      posicao: { v: 'fundos', s: 'confirmado' }, // semente
      programa: { v: '1 suíte + 1 dormitório', s: 'confirmado' },
      areaPrivativaAprox: { v: 82, s: 'aviso' },
      vagas: { v: 1, s: 'aviso' },
      ambientes: {
        v: [
          ['Living + jantar + cozinha', '≈33,21 m²'],
          ['Suíte', '≈14,20 m²'],
          ['Dormitório', '≈11,40 m²'],
          ['BWC', '≈4,05 m²'],
          ['BWC', '≈3,42 m²'],
          ['Lavação', '≈3,06 m²'],
        ],
        s: 'aviso',
      },
    },
    { id: 'final-03', nome: 'Final 03', posicao: { v: 'fundos', s: 'confirmado' }, espelhoDe: 'final-02' }, // posição: semente
  ],
  // CONFLITO de preço nas fontes (599 mil × 690–730 mil) — não publicar.
  precos: { mostrar: false, tabela: null },
  // Calibragem medida na master (ELEVA_MAPA_MIDIA §3) e conferida na captura do hero.
  cotasFachada: {
    imagem: 'fachada/fachada-frontal-crepusculo-master.jpg',
    imagemRetrato: 'fachada/fachada-frontal-crepusculo-retrato.jpg',
    platibanda: 13.5,
    topos: [79, 59.3, 40.3, 22], // térreo, 1º, 2º, 3º pavimento
    calcada: 100,
  },
  // Planta v2 (a v1 do lançamento está em conflito e fora do build). Pontos medidos sobre a imagem 720×1280.
  plantaPavimento: {
    imagem: 'plantas/pavimento-tipo-v2-principal.jpg',
    hotspots: [
      // "AP Tipo 01" está escrito na planta, na metade superior.
      { tipologia: 'final-01', pontos: '37,5 81,5 81,47 61,47 61,38 25,38 25,20 37,20', s: 'confirmado' },
      // Metades inferiores espelhadas: QUAL lado é o 02 e qual é o 03 não está na planta. Confirmar com a Eleva.
      { tipologia: 'final-02', pontos: '25,47 54,47 54,95 25,95', s: 'aviso' },
      { tipologia: 'final-03', pontos: '55,47 83,47 83,95 55,95', s: 'aviso' },
    ],
  },
  // Mídia editorial da página /essenza-residence (rótulos = diferenciaisComuns confirmados).
  midia: {
    abertura: 'fachada/fachada-perspectiva-crepusculo.jpg',
    areasComuns: [
      { arquivo: 'renders/hall-entrada.jpg', rotulo: 'Hall de entrada' },
      { arquivo: 'renders/hall-elevador.jpg', rotulo: 'Hall do elevador' },
      { arquivo: 'renders/circulacao-interna.jpg', rotulo: 'Circulação' },
      { arquivo: 'renders/salao-de-festas-gourmet.jpg', rotulo: 'Salão de festas' },
      { arquivo: 'renders/espaco-kids.jpg', rotulo: 'Espaço kids' },
    ],
    // duração medida com ffprobe no arquivo: 93,4 s
    filme: { video: 'video/essenza-filme-oficial.mp4', poster: 'video/essenza-filme-oficial-poster.jpg', duracaoSegundos: 93.4 },
  },
  // Página /localizacao.
  localizacao: {
    cidade: 'ituporanga',
    pontosProximos: { v: null, s: 'aviso' }, // PENDENTE — lista oficial da Eleva com distâncias. Não estimar.
    // Recorte 0–6 s do drone: o original (referencia/media) tem logo queimado a partir de 6,1 s.
    video: { arquivo: 'video/drone-chegada-essenza-recorte.mp4', poster: 'video/drone-chegada-essenza-poster.jpg', largura: 540, altura: 960 },
    foto: 'cidade/ituporanga-por-do-sol.jpg', // autoria PENDENTE (ver manifest)
  },
  // Diário — datas confirmadas pelo Instagram. Adicionar marco = 1 objeto.
  obra: [
    { data: '2026-01', marco: 'Lançamento do Essenza Residence' },
    {
      data: '2026-05-06',
      marco: 'Sapatas concretadas',
      // Mesmo vídeo da fundação. A foto da concretagem tem operários: fica fora do /obra (sem autorização).
      midia: ['obra/fundacao-concretagem-sapata.jpg', 'obra/fundacao-escavacao.jpg', 'obra/fundacao-formas-sapata.jpg'],
      video: { arquivo: 'video/obra-fundacao-loop.mp4', poster: 'video/obra-fundacao-loop-poster.jpg', largura: 540, altura: 960 },
    },
    { data: '2026-06-09', marco: 'Concretagem do 1º pavimento' },
    { data: '2026-08-18', marco: 'Visita de alunos do Colégio Galileu à obra' },
    { data: '2026-09-16', marco: 'Chegada das vigotas', midia: 'obra/vigotas-formas-pavimento.jpg' },
    { data: '2026-09-24', marco: 'Primeira laje concretada', midia: ['obra/laje-drone-bomba.jpg', 'obra/concreto-caminhao-detalhe.jpg'] },
    { data: '2026-11-11', marco: 'Pilares do 2º pavimento' },
    { data: '2026-12-15', marco: 'Concretagem da segunda laje', midia: 'obra/laje-concretagem-equipe.jpg' },
  ],
} as const satisfies EmpreendimentoInput;
