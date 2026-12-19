/**
 * Derivações de exibição do empreendimento (ficha técnica, FAQ).
 * Cada linha carrega o status de origem: o componente decide mostrar com exibivel()/PRODUCAO.
 */
import type { EmpreendimentoInput } from '../content/schema';
import type { Status } from '../config/tipos';
import { empresa } from '../config/empresa';
import { textoIncorporacao } from './legal';
import { numero, lista } from './formato';

export interface Linha {
  chave: string;
  valor: string | null;
  status: Status;
}

const NAO_COMUNS = /^(Elevador|Fachada)/i;

export function tipologiasResumo(emp: EmpreendimentoInput): string | null {
  const porId = new Map(emp.tipologias.map((t) => [t.id, t]));
  const partes: string[] = [];
  for (const t of emp.tipologias) {
    if ('espelhoDe' in t) {
      partes.push(`${t.nome}: espelhada do ${porId.get(t.espelhoDe)?.nome ?? t.espelhoDe}`);
    } else if (t.programa.s === 'confirmado' && t.programa.v) {
      partes.push(`${t.nome}: ${t.programa.v}`);
    }
  }
  return partes.length ? partes.join(' · ') : null;
}

/** Pior status entre campos (para linhas compostas). */
function pior(...s: Status[]): Status {
  for (const x of ['bloqueante', 'aviso', 'opcional'] as const) if (s.includes(x)) return x;
  return 'confirmado';
}

export function fichaTecnica(emp: EmpreendimentoInput): Linha[] {
  const inc = textoIncorporacao(emp);
  const comuns = emp.diferenciaisComuns.v ?? [];
  const pav = emp.pavimentos.v;
  const vagas = emp.tipologias.flatMap((t) =>
    'vagas' in t && t.vagas.v !== null ? [{ nome: t.nome, n: t.vagas.v, s: t.vagas.s }] : [],
  );
  return [
    { chave: 'Endereço', valor: emp.endereco.v, status: emp.endereco.s },
    { chave: 'Status', valor: emp.status.v ? emp.status.v.charAt(0).toUpperCase() + emp.status.v.slice(1) : null, status: emp.status.s },
    {
      chave: 'Incorporadora',
      valor: `${empresa.razaoSocial.v} — CNPJ ${empresa.cnpj.v}`,
      status: pior(empresa.razaoSocial.s, empresa.cnpj.s),
    },
    // Lei 4.591/64: a linha do registro sempre aparece; sem cartório, só no dev (o build de produção falha).
    { chave: 'Registro da incorporação', valor: inc.texto, status: inc.pendente ? 'aviso' : 'confirmado' },
    {
      chave: 'Pavimentos',
      valor: pav ? `Térreo (${pav.terreo}) + ${pav.tipo} pavimentos-tipo` : null,
      status: emp.pavimentos.s,
    },
    { chave: 'Apartamentos por andar', valor: emp.unidadesPorAndar.v?.toString() ?? null, status: emp.unidadesPorAndar.s },
    { chave: 'Total de apartamentos', valor: emp.totalUnidades.v?.toString() ?? null, status: emp.totalUnidades.s },
    { chave: 'Tipologias', valor: tipologiasResumo(emp), status: 'confirmado' },
    {
      chave: 'Vagas de garagem',
      valor: vagas.length ? vagas.map((v) => `${v.nome}: ${v.n}`).join(' · ') : null,
      status: vagas.length ? pior(...vagas.map((v) => v.s)) : 'aviso',
    },
    {
      chave: 'Elevador',
      valor: comuns.some((c) => /^Elevador$/i.test(c)) ? 'Sim' : null,
      status: emp.diferenciaisComuns.s,
    },
    {
      chave: 'Áreas comuns',
      valor: comuns.filter((c) => !NAO_COMUNS.test(c)).length ? lista(comuns.filter((c) => !NAO_COMUNS.test(c))) : null,
      status: emp.diferenciaisComuns.s,
    },
    {
      chave: 'Área construída (CNO)',
      valor: emp.areaConstruidaCNO.v !== null ? `${numero(emp.areaConstruidaCNO.v)} m²` : null,
      status: emp.areaConstruidaCNO.s,
    },
    { chave: 'Previsão de entrega', valor: emp.previsaoEntrega.v, status: emp.previsaoEntrega.s },
  ];
}

/** Tipologia com o espelho resolvido: Final 03 herda programa, áreas e ambientes do Final 02. */
export interface TipologiaResolvida {
  id: string;
  nome: string;
  posicao: { v: 'frente' | 'fundos' | null; s: Status };
  programa: { v: string | null; s: Status };
  area: { v: number | null; s: Status };
  vagas: { v: number | null; s: Status };
  ambientes: { v: readonly (readonly [string, string | null])[] | null; s: Status };
  /** Nome da tipologia de origem quando a planta é espelhada. */
  espelhoDe?: { id: string; nome: string };
}

export function tipologiasResolvidas(emp: EmpreendimentoInput): TipologiaResolvida[] {
  const porId = new Map(emp.tipologias.map((t) => [t.id, t]));
  return emp.tipologias.flatMap((t): TipologiaResolvida[] => {
    const base = 'espelhoDe' in t ? porId.get(t.espelhoDe) : t;
    if (!base || 'espelhoDe' in base) return [];
    return [
      {
        id: t.id,
        nome: t.nome,
        posicao: t.posicao,
        programa: base.programa,
        area: base.areaPrivativaAprox,
        vagas: base.vagas,
        ambientes: base.ambientes,
        ...('espelhoDe' in t ? { espelhoDe: { id: base.id, nome: base.nome } } : {}),
      },
    ];
  });
}
