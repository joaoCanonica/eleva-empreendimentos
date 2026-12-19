// Fonte única dos metadados editoriais de mídia. scripts/manifest.mjs cruza isto com public/media/.
// Arquivo novo em public/media sem entrada aqui = falha no build (pnpm manifest --check).
//
// qualidade: A (até desktop grande) · B (mobile e blocos médios) · C (provisório, pedir original)
// legendaRender: imagem de render/decorado → exige LEGENDA_RENDER (regra 3)
// pessoasReais: aparece pessoa real (não CGI)
// rostoIdentificavel: rosto reconhecível → só publica com autorizacao === true (regra 7)
// autorizacao: true | false | null (null = não solicitada)
// usar: false = não publicar (texto queimado, conflito, só referência)

const FILME = 'Frame do filme oficial (Instagram @elevaempreendimentos, vídeo fixado)';
const IG = 'Instagram @elevaempreendimentos';

/** @type {Record<string, {origem:string, qualidade:'A'|'B'|'C', legendaRender:boolean, pessoasReais?:boolean, rostoIdentificavel?:boolean, autorizacao?:boolean|null, usar?:boolean, nota?:string, alt:string}>} */
export const meta = {
  // brand
  'brand/eleva-logo.svg': { origem: 'Vetorização WAXLO do logo da Eleva', qualidade: 'A', legendaRender: false, alt: 'Eleva Empreendimentos' },
  'brand/eleva-logo-negativo.svg': { origem: 'Vetorização WAXLO do logo da Eleva', qualidade: 'A', legendaRender: false, alt: 'Eleva Empreendimentos' },
  'brand/eleva-horizontal.svg': { origem: 'Vetorização WAXLO do logo da Eleva', qualidade: 'A', legendaRender: false, alt: 'Eleva Empreendimentos' },
  'brand/eleva-horizontal-negativo.svg': { origem: 'Vetorização WAXLO do logo da Eleva', qualidade: 'A', legendaRender: false, alt: 'Eleva Empreendimentos' },
  'brand/eleva-simbolo.svg': { origem: 'Vetorização WAXLO do logo da Eleva', qualidade: 'A', legendaRender: false, alt: '' },
  'brand/eleva-simbolo-negativo.svg': { origem: 'Vetorização WAXLO do logo da Eleva', qualidade: 'A', legendaRender: false, alt: '' },
  'brand/essenza-assinatura.svg': { origem: `Vetorização WAXLO (potrace) a partir do ${FILME.toLowerCase()}`, qualidade: 'B', legendaRender: false, alt: 'Essenza Residence' },
  'brand/essenza-assinatura-negativo.svg': { origem: `Vetorização WAXLO (potrace) a partir do ${FILME.toLowerCase()}`, qualidade: 'B', legendaRender: false, alt: 'Essenza Residence' },
  'brand/essenza-assinatura-dourado.svg': { origem: `Vetorização WAXLO (potrace) a partir do ${FILME.toLowerCase()}`, qualidade: 'B', legendaRender: false, alt: 'Essenza Residence' },

  // fachada (todas são renders: o prédio está em obra)
  'fachada/fachada-frontal-crepusculo-master.jpg': { origem: `${IG}, carrossel 3×2 montado pela WAXLO`, qualidade: 'A', legendaRender: true, alt: 'Render da fachada frontal do Essenza Residence ao entardecer: térreo com portaria e garagem, três pavimentos com pele de vidro e frisos de luz.' },
  'fachada/fachada-frontal-crepusculo-retrato.jpg': { origem: 'Recorte vertical (altura total) da fachada master, gerado pela WAXLO para o hero mobile', qualidade: 'A', legendaRender: true, alt: 'Render da fachada frontal do Essenza Residence ao entardecer: térreo com portaria e garagem, três pavimentos com pele de vidro e frisos de luz.' },
  'fachada/fachada-perspectiva-crepusculo.jpg': { origem: IG, qualidade: 'A', legendaRender: true, alt: 'Render do Essenza Residence em perspectiva a partir da rua, ao entardecer, com fachada de vidro e volumes em cinza.' },
  'fachada/portaria-letreiro-alta.jpg': { origem: IG, qualidade: 'A', legendaRender: true, alt: 'Render da portaria com o letreiro Essenza Residence em parede de concreto aparente iluminada.' },
  'fachada/portaria-letreiro-essenza.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render da portaria com o letreiro Essenza Residence e jardim junto à calçada.' },
  'fachada/fachada-rua-panoramica.jpg': { origem: IG, qualidade: 'B', legendaRender: true, alt: 'Render da base da fachada vista da rua, com portão em madeira, jardim e calçada em paver.' },
  'fachada/perspectiva-rua.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render do Essenza Residence visto da rua, em perspectiva, com céu azul.' },
  'fachada/aerea-render-lateral.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Vista aérea com o render do Essenza Residence inserido no bairro, mostrando a lateral do prédio e o estacionamento.' },
  'fachada/detalhe-pele-de-vidro.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render em detalhe da pele de vidro da fachada, com caixilhos finos.' },

  // renders internos (frames 720×1280 do filme; pedir originais)
  'renders/hall-entrada.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render do hall de entrada com sofá, painel ripado em madeira e luminária de piso.' },
  'renders/hall-elevador.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render do hall do elevador com escada, porta de inox e painel em madeira.' },
  'renders/hall-elevador-post-com-texto.jpg': { origem: `${IG} (post com texto aplicado)`, qualidade: 'C', legendaRender: true, usar: false, nota: 'Texto queimado na imagem. Usar renders/hall-elevador.jpg.', alt: 'Render do hall do elevador com texto promocional aplicado.' },
  'renders/circulacao-interna.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render de circulação interna com piso claro, fita de luz no teto e painel em madeira.' },
  'renders/living-integrado.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render do living integrado com mesa de jantar, sofá e painel de TV em pedra clara.' },
  'renders/suite.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render de suíte com cama de casal, cabeceira em tons claros e janela ampla.' },
  'renders/detalhe-decoracao.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render em detalhe de aparador com objetos decorativos e parede em pedra clara.' },
  'renders/salao-de-festas-gourmet.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render do salão de festas com bancada gourmet, banquetas e mesa de jantar.' },
  'renders/espaco-kids.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render do espaço kids com playground e escorregador.' },

  // plantas
  'plantas/pavimento-tipo-v2-principal.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Planta humanizada do pavimento-tipo com três apartamentos, escada e elevador no núcleo central.' },
  'plantas/pavimento-tipo-v1-lancamento.jpg': { origem: `${IG}, vídeo de lançamento`, qualidade: 'B', legendaRender: true, usar: false, nota: 'CONFLITO com a planta v2. Só referência.', alt: 'Planta humanizada do pavimento-tipo apresentada no vídeo de lançamento.' },

  // obra (fotos/frames reais)
  'obra/fundacao-escavacao.jpg': { origem: `${IG}, vídeo da fundação`, qualidade: 'B', legendaRender: false, alt: 'Escavação da fundação do Essenza Residence com escavadeira e formas de madeira.' },
  'obra/fundacao-formas-sapata.jpg': { origem: `${IG}, vídeo da fundação`, qualidade: 'B', legendaRender: false, alt: 'Formas de madeira das sapatas posicionadas no terreno escavado.' },
  'obra/fundacao-concretagem-sapata.jpg': { origem: `${IG}, vídeo da fundação`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: false, autorizacao: null, alt: 'Concretagem de sapata da fundação, com armaduras dos pilares e operários de capacete.' },
  'obra/fundacao-concretagem-sapata-2.jpg': { origem: `${IG}, vídeo da fundação`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: false, autorizacao: null, alt: 'Operários lançando concreto em sapata da fundação.' },
  'obra/vigotas-formas-pavimento.jpg': { origem: `${IG}, vídeo das vigotas`, qualidade: 'B', legendaRender: false, alt: 'Formas e escoramento de madeira do pavimento, com vigas montadas.' },
  'obra/laje-drone-bomba.jpg': { origem: `${IG}, vídeo da concretagem de laje`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: false, autorizacao: null, alt: 'Vista aérea da laje do Essenza Residence pronta para concretagem, com caminhão-bomba ao lado.' },
  'obra/laje-concretagem-equipe.jpg': { origem: `${IG}, vídeo da concretagem de laje`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: false, autorizacao: null, alt: 'Equipe sobre a laje treliçada com mangueira da bomba de concreto.' },
  'obra/concreto-caminhao-detalhe.jpg': { origem: `${IG}, vídeo da primeira laje`, qualidade: 'B', legendaRender: false, alt: 'Concreto saindo da calha do caminhão betoneira.' },
  'obra/obra-leitura-projeto.jpg': { origem: `${IG}, vídeo das vigotas`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: true, autorizacao: null, alt: 'Duas pessoas de capacete leem o projeto sobre o pavimento em formas.' },
  'obra/obra-leitura-projeto-2.jpg': { origem: `${IG}, vídeo das vigotas`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: true, autorizacao: null, alt: 'Duas pessoas de capacete conferem o projeto na obra.' },

  // cidade (origem das imagens a confirmar com a Eleva)
  'cidade/ituporanga-por-do-sol.jpg': { origem: `${FILME}. Autoria das imagens da cidade PENDENTE`, qualidade: 'B', legendaRender: false, nota: 'Confirmar se a imagem é própria da Eleva.', alt: 'Ituporanga ao pôr do sol, com o rio e uma ponte vermelha em primeiro plano.' },
  'cidade/ituporanga-monumento-cruz.jpg': { origem: `${FILME}. Autoria das imagens da cidade PENDENTE`, qualidade: 'B', legendaRender: false, nota: 'Confirmar se a imagem é própria da Eleva.', alt: 'Monumento da cruz iluminada em Ituporanga, ao anoitecer.' },
  'cidade/drone-avenida-ituporanga.jpg': { origem: `${IG}, vídeo de drone. Autoria PENDENTE`, qualidade: 'B', legendaRender: false, nota: 'Confirmar se a imagem é própria da Eleva.', alt: 'Vista aérea de uma avenida de Ituporanga.' },
  'cidade/drone-ituporanga-ate-essenza.jpg': { origem: `${IG}, vídeo de drone com render composto`, qualidade: 'B', legendaRender: true, usar: false, nota: 'Logo e assinatura queimados na imagem. Usar como referência.', alt: 'Vista aérea do bairro com o render do Essenza Residence composto e o logo da Eleva sobreposto.' },
  'cidade/mapa-localizacao-pontos.jpg': { origem: `${IG}, vídeo de lançamento`, qualidade: 'C', legendaRender: false, usar: false, nota: 'Nomes ilegíveis. Só referência até a lista oficial de pontos.', alt: 'Mapa aéreo animado com rotas e pontos próximos ao empreendimento.' },

  // vídeo
  'video/essenza-filme-oficial.mp4': { origem: `${IG}, filme oficial (94 s)`, qualidade: 'B', legendaRender: true, alt: 'Filme oficial do Essenza Residence: cidade, fachada, portaria, hall, apartamento decorado, áreas comuns e planta.' },
  'video/essenza-filme-oficial-poster.jpg': { origem: FILME, qualidade: 'B', legendaRender: true, alt: 'Render da fachada do Essenza Residence vista da rua.' },
  'video/drone-chegada-essenza.mp4': { usar: false, origem: `${IG}, vídeo de drone (recorte de 9 s)`, qualidade: 'B', legendaRender: true, nota: 'Logo e assinatura queimados a partir de 6,1 s. Publicar o recorte video/drone-chegada-essenza-recorte.mp4.', alt: 'Voo de drone sobre Ituporanga até o terreno, terminando no render do Essenza Residence com o logo da Eleva.' },
  'video/drone-chegada-essenza-recorte.mp4': { origem: `Recorte 0–6 s (WAXLO, ffmpeg) do vídeo de drone do ${IG}`, qualidade: 'B', legendaRender: true, nota: 'Do meio para o fim o terreno vira o render composto do prédio: exige LEGENDA_RENDER.', alt: 'Voo de drone sobre o Jardim América, em Ituporanga, até a esquina da Rua Canadá, onde o terreno dá lugar ao render do Essenza Residence.' },
  'video/drone-chegada-essenza-poster.jpg': { origem: `${IG}, vídeo de drone`, qualidade: 'B', legendaRender: false, alt: 'Vista aérea do bairro Jardim América com a obra do Essenza Residence.' },
  'video/obra-laje-loop.mp4': { usar: false, nota: 'Legendas queimadas em todo o recorte ("Concretagem", "cronograma previsto para 2026"…). Usar video/obra-fundacao-loop.mp4.', origem: `${IG}, vídeo da concretagem de laje (recorte de 7 s)`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: false, autorizacao: null, alt: 'Vista aérea da concretagem da laje.' },
  'video/obra-laje-loop-poster.jpg': { usar: false, nota: 'Legendas queimadas em todo o recorte ("Concretagem", "cronograma previsto para 2026"…). Usar video/obra-fundacao-loop.mp4.', origem: `${IG}, vídeo da concretagem de laje`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: false, autorizacao: null, alt: 'Vista aérea da laje treliçada antes da concretagem.' },
  'video/obra-fundacao-loop.mp4': { origem: `${IG}, vídeo da fundação (recorte de 8 s)`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: false, autorizacao: null, alt: 'Concretagem das sapatas da fundação.' },
  'video/obra-fundacao-loop-poster.jpg': { origem: `${IG}, vídeo da fundação`, qualidade: 'B', legendaRender: false, pessoasReais: true, rostoIdentificavel: false, autorizacao: null, alt: 'Operários concretam uma sapata da fundação.' },
};
