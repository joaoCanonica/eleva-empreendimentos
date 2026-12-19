/**
 * Versões em texto para IAs (llms.txt e /{slug}.md). SÓ dado `confirmado` (publicavel), em qualquer ambiente:
 * nada de 'aviso', nem no dev. Exceção legal: o registro da incorporação (Lei 4.591/64) sempre vai —
 * sem cartório ele leva a marca de pendente, e o build de produção falha antes de publicar.
 */
import { empresa as emp0, type Empresa } from '../config/empresa';
import { publicavel } from '../config/tipos';
import { cidades, type ChaveCidade } from '../config/cidades';
import { SITE } from '../config/site';
import { empreendimentos } from '../content/empreendimentos';
import type { EmpreendimentoInput } from '../content/schema';
import { fichaTecnica, tipologiasResolvidas } from './empreendimento';
import { textoIncorporacao, ROTULO_AREA, CONFORME_MEMORIAL } from './legal';
import { url } from './seo';
import { numero } from './formato';

const empresa: Empresa = emp0;
const fone = () => {
  const d = (empresa.whatsapp.v ?? '').replace(/^55/, '');
  return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d;
};

export function fichaMarkdown(e: EmpreendimentoInput): string {
  const linhas = fichaTecnica(e).filter((l) => l.status === 'confirmado' && l.valor && l.chave !== 'Registro da incorporação');
  const tips = tipologiasResolvidas(e);
  const out: string[] = [
    `# ${e.nome}`,
    '',
    `> ${e.nome}${publicavel(e.endereco) ? `, ${e.endereco.v}` : ''}. Incorporadora: ${empresa.razaoSocial.v}. ${SITE.desambiguacao}.`,
    '',
    textoIncorporacao(e).texto,
    '',
    '## Ficha técnica',
    '',
    ...linhas.map((l) => `- ${l.chave}: ${l.valor}`),
    '',
    '## Tipologias',
    '',
    ...tips.map((t) => {
      const partes = [publicavel(t.programa) ? t.programa.v : null, publicavel(t.posicao) ? (t.posicao.v === 'frente' ? 'frente' : 'fundos') : null];
      if (publicavel(t.area)) partes.push(`≈ ${numero(t.area.v)} m² (${ROTULO_AREA})`);
      if (publicavel(t.vagas)) partes.push(`${t.vagas.v} vaga(s)`);
      if (t.espelhoDe) partes.push(`planta espelhada do ${t.espelhoDe.nome}`);
      return `- [${t.nome}](${url(`/${e.slug}/plantas/${t.id}`)}): ${partes.filter(Boolean).join('; ')}`;
    }),
  ];
  if (publicavel(e.acabamentos)) {
    out.push('', '## Acabamentos', '', ...e.acabamentos.v.map((a) => `- ${a}`), '', `Especificações ${CONFORME_MEMORIAL}.`);
  }
  if (e.obra.length) {
    out.push('', '## Diário de obra', '', ...[...e.obra].sort((a, b) => b.data.localeCompare(a.data)).map((m) => `- ${m.data}: ${m.marco}`));
  }
  out.push(
    '',
    '## Contato',
    '',
    `- WhatsApp: ${fone()}`,
    ...(publicavel(empresa.instagram) ? [`- Instagram: ${empresa.instagram.v}`] : []),
    `- Página: ${url(`/${e.slug}`)}`,
    '',
    '## Avisos',
    '',
    `- Imagens dos materiais de divulgação são meramente ilustrativas. Mobiliário, decoração e paisagismo não fazem parte do contrato.`,
    `- Áreas: ${ROTULO_AREA}, até o quadro de áreas da NBR 12.721.`,
    `- Preços não são publicados neste site.`,
    '',
  );
  return out.join('\n');
}

export function llmsTxt(): string {
  const out: string[] = [
    `# ${SITE.desambiguacao}`,
    '',
    `> ${empresa.razaoSocial.v}${publicavel(empresa.cnpj) ? ` (CNPJ ${empresa.cnpj.v})` : ''}, incorporadora${publicavel(empresa.sede) ? ` com sede em ${empresa.sede.v}` : ''}. Não confundir com empresas homônimas de outros estados.`,
    '',
    'Dados publicados apenas quando confirmados pela incorporadora.',
    '',
    '## Empreendimentos',
    '',
    ...empreendimentos.map((e) => `- [${e.nome}](${url(`/${e.slug}.md`)}): ${[publicavel(e.status) ? e.status.v : null, publicavel(e.endereco) ? e.endereco.v : null].filter(Boolean).join(', ')}. ${textoIncorporacao(e).texto}`),
    '',
    '## Páginas',
    '',
    ...empreendimentos.flatMap((e) => [`- [${e.nome}](${url(`/${e.slug}`)})`, `- [Plantas do ${e.nome}](${url(`/${e.slug}/plantas`)})`]),
    `- [Diário de obra](${url('/obra')})`,
    `- [Localização](${url('/localizacao')})`,
    `- [A Eleva](${url('/a-eleva')})`,
    `- [Contato](${url('/contato')}): WhatsApp ${fone()}`,
    '',
  ];
  const cidadesUsadas = [...new Set(empreendimentos.map((e) => e.localizacao?.cidade).filter(Boolean))] as ChaveCidade[];
  const fatos = cidadesUsadas.flatMap((k) => {
    const c = cidades[k];
    if (!c) return [];
    const p = [publicavel(c.regiao) ? c.regiao.v : null, publicavel(c.populacao) ? `${numero(c.populacao.v.habitantes)} habitantes (Censo ${c.populacao.v.ano})` : null].filter(Boolean);
    return p.length ? [`- ${c.nome}/${c.uf}: ${p.join('; ')}. Fonte: ${c.fonte.rotulo}.`] : [];
  });
  if (fatos.length) out.push('## Cidades', '', ...fatos, '');
  return out.join('\n');
}
