/**
 * Regra 1: o que não está aqui como 'confirmado' não aparece no site.
 * - confirmado: publica.
 * - aviso: dado provável/pendente. Em dev aparece marcado "a confirmar"; em produção some.
 * - opcional: só publica se houver valor e autorização; nunca bloqueia.
 * - bloqueante: sem ele o build de produção (PUBLIC_ENV=production) falha.
 */
export type Status = 'confirmado' | 'opcional' | 'aviso' | 'bloqueante';
export const STATUS = ['confirmado', 'opcional', 'aviso', 'bloqueante'] as const satisfies readonly Status[];

export interface Campo<T> {
  readonly v: T | null;
  readonly s: Status;
}

export const campo = <T>(v: T | null, s: Status): Campo<T> => ({ v, s });

export function isCampo(x: unknown): x is Campo<unknown> {
  return (
    typeof x === 'object' && x !== null && 'v' in x && 's' in x &&
    (STATUS as readonly string[]).includes((x as { s: unknown }).s as string)
  );
}

/** Valor publicável em produção: só 'confirmado' com valor. */
export function publicavel<T>(c: Campo<T> | undefined): c is Campo<T> & { v: T } {
  return !!c && c.s === 'confirmado' && c.v !== null;
}

/** Valor exibível no ambiente atual: confirmado sempre; aviso só fora de produção (marcado). */
export function exibivel<T>(c: Campo<T> | undefined, producao: boolean): c is Campo<T> & { v: T } {
  if (!c || c.v === null) return false;
  if (c.s === 'confirmado') return true;
  return c.s === 'aviso' && !producao;
}
