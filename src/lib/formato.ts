/** Formatação pt-BR para dados do config. */
export const numero = (n: number) => n.toLocaleString('pt-BR');
export const area = (m2: number) => `≈ ${numero(m2)} m²`;
/** 93,4 s → "1 min 33 s" */
export function duracao(seg: number): string {
  const t = Math.round(seg);
  const m = Math.floor(t / 60);
  const s = t % 60;
  return m ? `${m} min${s ? ` ${s} s` : ''}` : `${s} s`;
}
/** Junta lista em pt-BR: "a, b e c". */
export function lista(itens: readonly string[]): string {
  if (itens.length < 2) return itens.join('');
  return `${itens.slice(0, -1).join(', ')} e ${itens.at(-1)}`;
}
