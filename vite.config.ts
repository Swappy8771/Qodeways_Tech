import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const ROUTES = ['/', '/services', '/portfolio', '/about', '/contact'];

/**
 * Fills __SITE_URL__ / __GSC_META__ in index.html (link previews, canonical URL)
 * and writes robots.txt + sitemap.xml at build time for the configured domain.
 */
const seo = (siteUrl: string, gscToken: string): Plugin => ({
  name: 'seo',
  transformIndexHtml: (html) =>
    html
      .replace(/__SITE_URL__/g, siteUrl)
      .replace(
        '<!--__GSC_META__-->',
        gscToken ? `<meta name="google-site-verification" content="${gscToken}" />` : ''
      ),
  generateBundle() {
    const today = new Date().toISOString().slice(0, 10);
    this.emitFile({
      type: 'asset',
      fileName: 'robots.txt',
      source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
    });
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source:
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        ROUTES.map((r) => `  <url><loc>${siteUrl}${r === '/' ? '/' : r}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
        `\n</urlset>\n`,
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  // Public URL of the live site. Set VITE_SITE_URL in Vercel once the custom domain is connected.
  const siteUrl = (env.VITE_SITE_URL || 'https://qodeways.vercel.app').replace(/\/$/, '');

  return {
    plugins: [react(), seo(siteUrl, env.VITE_GSC_VERIFICATION || '')],
    server: {
      port: 5173
    }
  };
});
