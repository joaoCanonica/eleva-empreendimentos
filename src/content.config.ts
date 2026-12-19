import { defineCollection } from 'astro:content';
import { empreendimentoSchema } from './content/schema';
import { empreendimentos as registro } from './content/empreendimentos';

const empreendimentos = defineCollection({
  loader: () => registro.map((e) => ({ id: e.slug, ...e })),
  schema: empreendimentoSchema,
});

export const collections = { empreendimentos };
