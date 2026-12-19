import type { Campo } from './tipos';

export interface Empresa {
  razaoSocial: Campo<string>;
  nomeFantasia: Campo<string>;
  cnpj: Campo<string>;
  sede: Campo<string>;
  /** Somente dígitos, com DDI. Usado apenas por src/lib/whatsapp.ts. */
  whatsapp: Campo<string>;
  instagram: Campo<string>;
  email: Campo<string>;
  horario: Campo<string>;
  /** Só com autorização registrada. Sem foto: rosto real exige autorização no manifest (regra 7). */
  socios: Campo<{ nome: string; papel: string }[]>;
  dominio: Campo<string>;
  /** Encarregado pelo tratamento de dados (LGPD art. 41): nome e canal. */
  encarregado: Campo<{ nome: string; contato: string }>;
}

export const empresa = {
  razaoSocial: { v: 'Eleva Empreendimentos LTDA', s: 'confirmado' },
  nomeFantasia: { v: 'Eleva Empreendimentos', s: 'confirmado' },
  cnpj: { v: '61.764.942/0001-30', s: 'confirmado' },
  sede: { v: 'Comunidade Nova Itália, 4405 — Bairro Nova Itália, Aurora/SC — CEP 89186-000', s: 'confirmado' },
  whatsapp: { v: '5547988233229', s: 'confirmado' },
  instagram: { v: 'https://www.instagram.com/elevaempreendimentos/', s: 'confirmado' },
  email: { v: null, s: 'aviso' }, // PENDENTE
  horario: { v: null, s: 'aviso' }, // PENDENTE
  socios: { v: null, s: 'opcional' }, // só com autorização
  dominio: { v: null, s: 'aviso' }, // PENDENTE (não usar elevaempreendimentos.com.br — regra 8)
  encarregado: { v: null, s: 'aviso' }, // PENDENTE — encarregado LGPD (art. 41)
} as const satisfies Empresa;
