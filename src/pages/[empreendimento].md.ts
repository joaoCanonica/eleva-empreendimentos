/** /{slug}.md — ficha técnica em texto limpo para IAs (só dado confirmado). */
import type { APIRoute, GetStaticPaths } from 'astro';
import { empreendimentos } from '../content/empreendimentos';
import { fichaMarkdown } from '../lib/textoIa';

export const getStaticPaths = (() => empreendimentos.map((emp) => ({ params: { empreendimento: emp.slug }, props: { emp } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(fichaMarkdown(props.emp as (typeof empreendimentos)[number]), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
