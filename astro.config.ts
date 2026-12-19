import { defineConfig } from 'astro/config';
import type { AstroIntegration } from 'astro';
import { readFile, readdir, rm } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFile } from 'node:fs/promises';
import { assertSemBloqueantes } from './src/lib/guard';
import { empresa } from './src/config/empresa';

// Domínio vem de empresa.dominio (PENDENTE). Regra 8: nunca elevaempreendimentos.com.br.
const dominio = (empresa.dominio as { v: string | null; s: string });
const SITE_URL = dominio.s === 'confirmado' && dominio.v ? `https://${dominio.v.replace(/^https?:\/\//, '').replace(/\/$/, '')}` : undefined;
const PRODUCAO = process.env.PUBLIC_ENV === 'production';

/**
 * robots.txt + sitemap.xml no fim do build. Sitemap só com domínio confirmado e só páginas indexáveis
 * (sem meta noindex). Fora de produção, robots bloqueia tudo (as páginas também levam noindex).
 */
function seoArquivos(): AstroIntegration {
  return {
    name: 'eleva:seo',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const raiz = fileURLToPath(dir);
        const urls: string[] = [];
        if (SITE_URL) {
          for (const f of (await readdir(raiz, { recursive: true })).sort()) {
            if (!f.endsWith('.html') || f.startsWith('_') || /(^|\/)404\.html$/.test(f)) continue;
            const html = await readFile(join(raiz, f), 'utf8');
            if (/<meta name="robots" content="noindex/.test(html)) continue;
            const caminho = '/' + f.replace(/\\/g, '/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '');
            urls.push(new URL(caminho, SITE_URL).href.replace(/\/$/, caminho === '/' ? '/' : ''));
          }
          await writeFile(
            join(raiz, 'sitemap.xml'),
            `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
          );
        }
        const robots = PRODUCAO && SITE_URL
          ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
          : 'User-agent: *\nDisallow: /\n';
        await writeFile(join(raiz, 'robots.txt'), robots);
        logger.info(`robots.txt (${PRODUCAO && SITE_URL ? 'indexável' : 'bloqueado'}) · sitemap: ${SITE_URL ? `${urls.length} URL(s)` : 'sem domínio confirmado, não gerado'}`);
      },
    },
  };
}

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
        // Foto de obra com pessoas reais e sem autorização: o glob de mídia faz o Astro emitir o original
        // em _astro mesmo sem uso. Se nenhuma página/CSS/JS a referencia, sai do dist (regra 7 + decisão do cliente).
        const comPessoas = (manifest.itens as { arquivo: string; pessoasReais?: boolean; autorizacao?: boolean | null }[])
          .filter((i) => i.pessoasReais && i.autorizacao !== true)
          .map((i) => basename(i.arquivo).replace(/\.[^.]+$/, ''));
        const todos = (await readdir(raiz, { recursive: true })).map(String);
        const referencias = (
          await Promise.all(todos.filter((f) => /\.(html|css|js|md|txt|xml)$/.test(f)).map((f) => readFile(join(raiz, f), 'utf8')))
        ).join('\n');
        const orfaos = todos.filter((f) => {
          const nome = basename(f);
          return f.startsWith('_astro') && comPessoas.some((r) => nome.startsWith(`${r}.`) || nome.startsWith(`${r}_`)) && !referencias.includes(nome);
        });
        await Promise.all(orfaos.map((f) => rm(join(raiz, f), { force: true })));
        if (orfaos.length) logger.info(`${orfaos.length} original(is) com pessoas reais sem uso removido(s) do dist.`);
        logger.info(`dist limpo: nenhuma das ${fora.length} mídia(s) não publicável(is) foi emitida.`);
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  // Domínio PENDENTE (regra 8: não usar elevaempreendimentos.com.br). Definir `site` quando houver.
  trailingSlash: 'never',
  // CSS total ≈ 6–7 KB gz por página: inline elimina o round-trip bloqueante (LCP).
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [guardEleva(), seoArquivos()],
  devToolbar: { enabled: false },
});
