import { empreendimentos } from '../content/empreendimentos';

/**
 * Destino do botão "Voltar" a partir do caminho da página (hierarquia do site).
 * É o href sem JS e para quem chegou direto; com histórico do próprio site o botão
 * usa history.back() (ver components/Voltar.astro). Home → null (sem botão).
 */
export function destinoVoltar(caminho: string): { href: string; rotulo: string } | null {
  const partes = caminho.split('/').filter(Boolean);
  if (partes.length === 0) return null;
  const emp = empreendimentos.find((e) => e.slug === partes[0]);
  if (emp && partes.length === 2 && partes[1] === 'plantas') return { href: `/${emp.slug}`, rotulo: emp.nome };
  if (emp && partes.length >= 3 && partes[1] === 'plantas') return { href: `/${emp.slug}/plantas`, rotulo: 'Plantas' };
  return { href: '/', rotulo: 'Início' };
}
