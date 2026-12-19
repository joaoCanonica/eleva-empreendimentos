/**
 * Trava de dados (regra 1). Sem APIs de Node: usado no astro.config (build) e na faixa de dev.
 */
import { empresa } from '../config/empresa';
import { cidades } from '../config/cidades';
import { empreendimentos } from '../content/empreendimentos';
import { isCampo, type Status } from '../config/tipos';

export interface Pendencia {
  caminho: string;
  status: Extract<Status, 'bloqueante' | 'aviso'>;
}

function varrer(no: unknown, caminho: string, out: Pendencia[]): void {
  if (isCampo(no)) {
    if (no.s === 'bloqueante' || no.s === 'aviso') out.push({ caminho, status: no.s });
    return;
  }
  if (Array.isArray(no)) {
    no.forEach((x, i) => {
      const id = typeof x === 'object' && x !== null && 'id' in x ? String((x as { id: unknown }).id) : String(i);
      varrer(x, `${caminho}[${id}]`, out);
    });
    return;
  }
  if (typeof no === 'object' && no !== null) {
    for (const [k, v] of Object.entries(no)) varrer(v, caminho ? `${caminho}.${k}` : k, out);
  }
}

export function coletarPendencias(): Pendencia[] {
  const out: Pendencia[] = [];
  varrer(empresa, 'empresa', out);
  varrer(cidades, 'cidades', out);
  for (const e of empreendimentos) varrer(e, e.slug, out);
  return out.sort((a, b) => (a.status === b.status ? 0 : a.status === 'bloqueante' ? -1 : 1));
}

export class ErroBloqueante extends Error {}

/** Lança se houver campo 'bloqueante'. Chamado em `astro build` com PUBLIC_ENV=production. */
export function assertSemBloqueantes(): void {
  const bloq = coletarPendencias().filter((p) => p.status === 'bloqueante');
  if (!bloq.length) return;
  throw new ErroBloqueante(
    [
      `Build de produção bloqueado: ${bloq.length} campo(s) 'bloqueante' sem confirmação.`,
      ...bloq.map((p) => `  ✖ ${p.caminho}`),
      'Preencha o valor confirmado e mude o status para "confirmado" em src/config/ ou src/content/empreendimentos/.',
    ].join('\n'),
  );
}
