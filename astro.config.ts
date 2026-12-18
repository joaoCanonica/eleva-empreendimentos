import { defineConfig } from 'astro/config';
import type { AstroIntegration } from 'astro';
import { readFile, readdir, rm } from 'node:fs/promises';
import { basename, join } from 'node:path';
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
      // Regras 3/7: mídia não publicável (texto queimado, conflito, rosto sem autorização) não vai ao ar.
      // Remove o que estiver em public/ e falha se alguma cópia (inclusive hash do astro:assets) vazou.
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const manifest = JSON.parse(
          await readFile(new URL('./public/media/media.manifest.json', import.meta.url), 'utf8'),
        ) as { itens: { arquivo: string; publicavel: boolean }[] };
        const fora = manifest.itens.filter((i) => !i.publicavel);
        await Promise.all(fora.map((i) => rm(join(raiz, 'media', i.arquivo), { force: true })));
        // O manifest tem notas internas (pendências, autoria): não vai para o ar.
        await rm(join(raiz, 'media', 'media.manifest.json'), { force: true });

        const radicais = fora.map((i) => basename(i.arquivo).replace(/\.[^.]+$/, ''));
        const vazados: string[] = [];
        for (const f of await readdir(raiz, { recursive: true })) {
          const nome = basename(f);
          if (radicais.some((r) => nome === r || nome.startsWith(`${r}.`) || nome.startsWith(`${r}_`))) vazados.push(f);
        }
        if (vazados.length) {
          throw new Error(`Mídia não publicável no dist (regras 3/7):\n  ${vazados.join('\n  ')}`);
        }
        logger.info(`dist limpo: nenhuma das ${fora.length} mídia(s) não publicável(is) foi emitida.`);
      },
    },
  };
}

export default defineConfig({
  // Domínio PENDENTE (regra 8: não usar elevaempreendimentos.com.br). Definir `site` quando houver.
  trailingSlash: 'never',
  // CSS total ≈ 6–7 KB gz por página: inline elimina o round-trip bloqueante (LCP).
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [guardEleva()],
  devToolbar: { enabled: false },
});
