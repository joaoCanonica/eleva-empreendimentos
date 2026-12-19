/** Datas em pt-BR a partir de AAAA-MM ou AAAA-MM-DD (sem fuso: são datas de calendário). */
const MESES = ['jan.', 'fev.', 'mar.', 'abr.', 'maio', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
const MESES_LONGOS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

export function partes(iso: string): { a: number; m: number; d?: number } {
  const [a, m, d] = iso.split('-').map(Number);
  return { a: a!, m: m!, ...(d ? { d } : {}) };
}

/** 2026-12-15 → 15/12/2026 · 2026-01 → jan. 2026 */
export function dataCurta(iso: string): string {
  const { a, m, d } = partes(iso);
  return d ? `${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}/${a}` : `${MESES[m - 1]} ${a}`;
}

/** 2026-12-15 → 15 de dezembro de 2026 · 2026-01 → janeiro de 2026 */
export function dataLonga(iso: string): string {
  const { a, m, d } = partes(iso);
  return d ? `${d} de ${MESES_LONGOS[m - 1]} de ${a}` : `${MESES_LONGOS[m - 1]} de ${a}`;
}

/** Valor para <time datetime>. */
export const datetime = (iso: string) => iso;

export function maisRecente<T extends { data: string }>(lista: readonly T[]): T | undefined {
  return [...lista].sort((x, y) => (x.data < y.data ? 1 : -1))[0];
}
