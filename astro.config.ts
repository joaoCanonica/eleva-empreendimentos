import { defineConfig } from 'astro/config';
import type { AstroIntegration } from 'astro';
import { readFile, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { assertSemBloqueantes } from './src/lib/guard';

/** Regra 1/2: `astro build` com PUBLIC_ENV=production falha se houver campo 'bloqueante'. */
function guardEleva(): AstroIntegration {
  return {
    name: 'eleva:guard',
    hooks: {
      'astro:config:setup': ({ command, logger }) => {
        if (command !== 'build' || process.env.PUBLIC_ENV !== 'production') return;
        try {
          assertSemBloqueantes();
          logger.info('nenhum campo bloqueante — build de produção liberado.');
        } catch (e) {
          logger.error((e as Error).message);
          throw e;
        }
      },
      // Regras 3/7: mídia marcada como não publicável no manifest (texto queimado, conflito,
      // rosto sem autorização) é removida do dist, mesmo que esteja em public/.
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const manifest = JSON.parse(
          await readFile(new URL('./public/media/media.manifest.json', import.meta.url), 'utf8'),
        ) as { itens: { arquivo: string; publicavel: boolean }[] };
        const fora = manifest.itens.filter((i) => !i.publicavel);
        await Promise.all(fora.map((i) => rm(`${raiz}media/${i.arquivo}`, { force: true })));
        // O manifest tem notas internas (pendências, autoria): não vai para o ar.
        await rm(`${raiz}media/media.manifest.json`, { force: true });
        logger.info(`${fora.length} mídia(s) não publicável(is) removida(s) do dist.`);
      },
    },
  };
}

export default defineConfig({
  // Domínio PENDENTE (regra 8: não usar elevaempreendimentos.com.br). Definir `site` quando houver.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [guardEleva()],
  devToolbar: { enabled: false },
});
