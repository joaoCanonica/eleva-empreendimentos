/**
 * Mensagem do formulário de contato. Função pura: roda no navegador; nenhum dado vai a servidor.
 * O link é sempre montado por linkWhatsApp (src/lib/whatsapp.ts).
 */
export interface DadosContato {
  nome: string;
  whatsapp?: string;
  interesse: string;
  mensagem?: string;
  empreendimento: string;
}

export const soDigitos = (s: string) => s.replace(/\D/g, '');

/** Celular/fixo BR com DDD: 10 ou 11 dígitos (aceita +55 na frente). */
export function telefoneValido(s: string): boolean {
  let d = soDigitos(s);
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  return d.length === 10 || d.length === 11;
}

export function montarMensagem(d: DadosContato): string {
  const linhas = [
    `Olá! Sou ${d.nome.trim()}.`,
    `Interesse: ${d.interesse} — ${d.empreendimento}.`,
  ];
  if (d.whatsapp?.trim()) linhas.push(`Meu WhatsApp: ${d.whatsapp.trim()}`);
  if (d.mensagem?.trim()) linhas.push('', d.mensagem.trim());
  return linhas.join('\n');
}
