import { mkdir, readFile, writeFile } from 'node:fs/promises';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';
import {BASE, SITE, pages} from './src/pages';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function head(title: string, description: string, url: string) {
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Visionary Norman Foundation" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}share.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Women in Visionary Norman Foundation shirts clapping at an event" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ');
}

/** Writes an HTML file per page, so each address loads directly and has its own preview. */
function staticPages(): Plugin {
  let outDir = '';
  return {
    name: 'static-pages',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const built = await readFile(path.join(outDir, 'index.html'), 'utf8');
      const withHead = (html: string) => built.replace(/<title>.*?<\/title>/s, () => html);
      for (const p of Object.values(pages)) {
        await mkdir(path.join(outDir, p.path), {recursive: true});
        await writeFile(path.join(outDir, p.path, 'index.html'), withHead(head(p.title, p.description, SITE + p.path)));
      }
      await writeFile(path.join(outDir, '404.html'), withHead('<title>Page not found | Visionary Norman Foundation</title>\n    <meta name="robots" content="noindex" />'));
      const urls = Object.values(pages).map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`).join('\n');
      await writeFile(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
      await writeFile(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
    },
  };
}

export default defineConfig(() => {
  return {
    base: BASE,
    plugins: [react(), tailwindcss(), staticPages()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify; file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
