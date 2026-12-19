/**
 * SEO/GEO: JSON-LD e URLs. Só dado `confirmado` entra no schema (publicavel), em qualquer ambiente.
 * PROIBIDO AggregateRating/Review (regra 6). Offer só com MOSTRAR_PRECOS e tabela completa (regra 4).
 */
import { empresa as emp0, type Empresa } from '../config/empresa';
import { publicavel } from '../config/tipos';
import { SITE, MOSTRAR_PRECOS } from '../config/site';
import type { EmpreendimentoInput } from '../content/schema';
import { AVISO_PRECO } from './legal';

const empresa: Empresa = emp0;

/** URL absoluta (só com domínio confirmado); sem domínio, o caminho relativo. */
export const url = (caminho: string) => (SITE.url ? new URL(caminho, SITE.url).href : caminho);
export const urlAbsoluta = (caminho: string) => (SITE.url ? new URL(caminho, SITE.url).href : undefined);

/** "Rua X, 1 — Bairro, Cidade/UF — CEP 00000-000" → PostalAddress. */
export function enderecoPostal(texto: string) {
  const [rua, meio = '', cepTxt = ''] = texto.split(' — ');
  const partes = meio.split(',').map((s) => s.trim());
  const cidadeUf = partes.pop() ?? '';
  const [cidade, uf] = cidadeUf.split('/');
  return {
    '@type': 'PostalAddress',
    // schema.org não tem bairro no PostalAddress: vai junto da rua.
    streetAddress: partes[0] ? `${rua}, ${partes[0]}` : rua,
    addressLocality: cidade,
    addressRegion: uf,
    postalCode: cepTxt.replace(/^CEP\s*/, ''),
    addressCountry: 'BR',
  };
}

const ORG_ID = url('/#organizacao');

export function organizacaoLd() {
  const tel = publicavel(empresa.whatsapp) ? `+${empresa.whatsapp.v}` : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: empresa.nomeFantasia.v,
    legalName: empresa.razaoSocial.v,
    alternateName: SITE.desambiguacao,
    ...(SITE.url && { url: SITE.url, logo: url('/icon-512.png') }),
    ...(publicavel(empresa.cnpj) && {
      taxID: empresa.cnpj.v,
      identifier: { '@type': 'PropertyValue', propertyID: 'CNPJ', value: empresa.cnpj.v },
    }),
    ...(publicavel(empresa.sede) && { address: enderecoPostal(empresa.sede.v) }),
    ...(publicavel(empresa.instagram) && { sameAs: [empresa.instagram.v] }),
    ...(tel && { contactPoint: { '@type': 'ContactPoint', telephone: tel, contactType: 'sales', availableLanguage: 'pt-BR' } }),
    ...(publicavel(empresa.email) && { email: empresa.email.v }),
  };
}

export function empreendimentoLd(e: EmpreendimentoInput, imagem?: string) {
  const preco = MOSTRAR_PRECOS && e.precos.mostrar && e.precos.tabela ? e.precos.tabela : null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ApartmentComplex',
    '@id': url(`/${e.slug}#empreendimento`),
    name: e.nome,
    description: `${e.nome}, ${publicavel(e.status) ? `${e.status.v}, ` : ''}${publicavel(e.endereco) ? e.endereco.v : ''}. Incorporadora: ${empresa.razaoSocial.v}${publicavel(empresa.cnpj) ? `, CNPJ ${empresa.cnpj.v}` : ''}. ${SITE.desambiguacao}.`,
    ...(SITE.url && { url: url(`/${e.slug}`) }),
    ...(imagem && { image: imagem }),
    ...(publicavel(e.endereco) && { address: enderecoPostal(e.endereco.v) }),
    ...(publicavel(e.geo) && { geo: { '@type': 'GeoCoordinates', latitude: e.geo.v.lat, longitude: e.geo.v.lng } }),
    ...(publicavel(e.totalUnidades) && { numberOfAccommodationUnits: e.totalUnidades.v }),
    ...(publicavel(e.diferenciaisComuns) && {
      amenityFeature: e.diferenciaisComuns.v.map((d) => ({ '@type': 'LocationFeatureSpecification', name: d, value: true })),
    }),
    ...(preco && {
      offers: {
        '@type': 'Offer',
        price: preco.valor,
        priceCurrency: 'BRL',
        validFrom: preco.data,
        description: `${preco.condicoes}. Tabela de ${preco.data}, ${AVISO_PRECO}.`,
      },
    }),
  };
}

export interface Migalha { nome: string; caminho: string }

/** BreadcrumbList exige URL absoluta em `item`: sem domínio confirmado, não é emitida. */
export function migalhasLd(itens: Migalha[]) {
  if (!SITE.url) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.nome, item: url(m.caminho) })),
  };
}

/** Guarda de regra 6, aplicada a todo JSON-LD emitido. */
export function semAvaliacao<T>(ld: T): T {
  const s = JSON.stringify(ld);
  if (/"(AggregateRating|Review|aggregateRating|review)"/.test(s)) throw new Error('[seo] AggregateRating/Review é proibido (regra 6).');
  return ld;
}

/** Título com desambiguação: "Parte | Eleva Empreendimentos · Ituporanga/SC" (se a parte já citar a cidade, só o nome). */
export function tituloCompleto(parte: string): string {
  return /Ituporanga\/SC/.test(parte) ? `${parte} | ${SITE.nome}` : `${parte} | ${SITE.desambiguacao}`;
}
