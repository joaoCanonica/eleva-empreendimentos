import { z } from 'astro/zod';
import { STATUS } from '../config/tipos';

const status = z.enum(STATUS);
export const campo = <T extends z.ZodType>(t: T) => z.object({ v: t.nullable(), s: status });

const ambiente = z.tuple([z.string(), z.string().nullable()]);

const tipologiaPropria = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  nome: z.string(),
  posicao: campo(z.enum(['frente', 'fundos'])),
  programa: campo(z.string()),
  /** Regra 5: sempre "área privativa aproximada" até o quadro NBR 12.721. Em m². */
  areaPrivativaAprox: campo(z.number().positive()),
  vagas: campo(z.number().int().nonnegative()),
  ambientes: campo(z.array(ambiente)),
});

const tipologiaEspelho = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  nome: z.string(),
  posicao: campo(z.enum(['frente', 'fundos'])),
  /** Planta espelhada de outra tipologia: herda programa, áreas e ambientes. */
  espelhoDe: z.string(),
});

const tabelaPreco = z.object({
  valor: z.number().positive(),
  /** Data da tabela (ISO). */
  data: z.string(),
  condicoes: z.string().min(1),
});

export const empreendimentoSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    nome: z.string(),
    endereco: campo(z.string()),
    geo: campo(z.object({ lat: z.number(), lng: z.number() })),
    cno: campo(z.string()),
    /** m², conforme CNO. */
    areaConstruidaCNO: campo(z.number().positive()),
    incorporacao: campo(z.object({ registro: z.string(), matricula: z.string() })),
    cartorio: campo(z.string()),
    pavimentos: campo(z.object({ terreo: z.string(), tipo: z.number().int().positive() })),
    unidadesPorAndar: campo(z.number().int().positive()),
    totalUnidades: campo(z.number().int().positive()),
    previsaoEntrega: campo(z.string()),
    status: campo(z.enum(['lançamento', 'em obra', 'pronto'])),
    arquitetura: campo(z.string()),
    diferenciaisComuns: campo(z.array(z.string())),
    acabamentos: campo(z.array(z.string())),
    tipologias: z.array(z.union([tipologiaPropria, tipologiaEspelho])),
    precos: z.object({ mostrar: z.boolean(), tabela: tabelaPreco.nullable() }),
    /**
     * Calibragem visual da fachada (não é dado publicado): y em % da altura da imagem, de cima para baixo.
     * topos[0] = topo do térreo, topos[1] = topo do 1º pavimento, ... (um por pavimento).
     * A imagem retrato é um recorte só horizontal da master, então os mesmos y valem para as duas.
     */
    cotasFachada: z
      .object({
        imagem: z.string(),
        imagemRetrato: z.string(),
        platibanda: z.number().min(0).max(100),
        topos: z.array(z.number().min(0).max(100)).min(1),
        calcada: z.number().min(0).max(100),
      })
      .optional(),
    /**
     * Planta do pavimento-tipo com hotspots por tipologia (SVG por cima da imagem).
     * pontos = polígono em coordenadas 0–100 (% da largura e da altura da imagem).
     * Trocar a imagem por planta em alta/vetor = mudar só este bloco (recalibrar os pontos).
     */
    plantaPavimento: z
      .object({
        imagem: z.string(),
        hotspots: z.array(z.object({ tipologia: z.string(), pontos: z.string(), s: status })),
      })
      .optional(),
    /** Mídia editorial da página do empreendimento (caminhos de src/lib/midia). */
    midia: z
      .object({
        abertura: z.string(),
        areasComuns: z.array(z.object({ arquivo: z.string(), rotulo: z.string() })),
        /** duracaoSegundos medida no arquivo (ffprobe), não estimada. */
        filme: z.object({ video: z.string(), poster: z.string(), duracaoSegundos: z.number().positive().optional() }).optional(),
      })
      .optional(),
    /**
     * Página /localizacao. cidade = chave de src/config/cidades.ts.
     * pontosProximos: só a lista OFICIAL da Eleva, com distância informada por ela. Proibido estimar.
     */
    localizacao: z
      .object({
        cidade: z.string(),
        pontosProximos: campo(
          z.array(z.object({ nome: z.string(), categoria: z.string().optional(), distancia: z.string() })),
        ),
        video: z.object({ arquivo: z.string(), poster: z.string(), largura: z.number(), altura: z.number() }).optional(),
        foto: z.string().optional(),
      })
      .optional(),
    obra: z.array(
      z.object({
        /** AAAA-MM ou AAAA-MM-DD */
        data: z.string().regex(/^\d{4}-\d{2}(-\d{2})?$/),
        marco: z.string(),
        /** Foto(s) do marco (caminho de src/lib/midia). No /obra, foto com pessoas reais só entra com autorização. */
        midia: z.union([z.string(), z.array(z.string())]).optional(),
        /** Vídeo curto em loop como "janela" no corte (VideoJanela). */
        video: z.object({ arquivo: z.string(), poster: z.string(), largura: z.number(), altura: z.number() }).optional(),
      }),
    ),
  })
  .superRefine((e, ctx) => {
    const ids = new Set(e.tipologias.map((t) => t.id));
    for (const t of e.tipologias) {
      if ('espelhoDe' in t && !ids.has(t.espelhoDe)) {
        ctx.addIssue({ code: 'custom', message: `tipologia ${t.id}: espelhoDe "${t.espelhoDe}" não existe` });
      }
    }
    if (e.cotasFachada && e.pavimentos.v && e.cotasFachada.topos.length !== e.pavimentos.v.tipo + 1) {
      ctx.addIssue({ code: 'custom', message: `cotasFachada.topos precisa de ${e.pavimentos.v.tipo + 1} valores (térreo + ${e.pavimentos.v.tipo} pavimentos)` });
    }
    for (const h of e.plantaPavimento?.hotspots ?? []) {
      if (!ids.has(h.tipologia)) ctx.addIssue({ code: 'custom', message: `plantaPavimento: tipologia "${h.tipologia}" não existe` });
    }
    if (e.precos.mostrar && !e.precos.tabela) {
      ctx.addIssue({ code: 'custom', message: 'precos.mostrar=true exige tabela (valor, data, condições) — regra 4' });
    }
  });

export type EmpreendimentoInput = z.input<typeof empreendimentoSchema>;
export type Empreendimento = z.output<typeof empreendimentoSchema>;
export type Tipologia = Empreendimento['tipologias'][number];
