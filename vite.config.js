import { defineConfig, loadEnv } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { fileURLToPath } from 'node:url';

const root = (p) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());
  const extraOrigin = env.VITE_ENQUIRY_ENDPOINT ? new URL(env.VITE_ENQUIRY_ENDPOINT).origin : '';

  // Strict Content-Security-Policy for the admin page in production builds
  // (skipped in dev, where Vite's HMR client needs inline scripts and websockets).
  const adminCsp = {
    name: 'admin-csp',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      if (!ctx.path.includes('/admin/')) return html;
      const csp = [
        "default-src 'self'",
        "script-src 'self'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        `connect-src 'self' https://script.google.com https://script.googleusercontent.com ${extraOrigin}`.trim(),
        "base-uri 'none'",
        "form-action 'none'",
        "object-src 'none'"
      ].join('; ');
      return html.replace('<head>', `<head>\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`);
    }
  };

  return {
    base: '/sessionSpectWebsite/',
    plugins: [svelte(), adminCsp],
    build: {
      rollupOptions: {
        input: { main: root('./index.html'), admin: root('./admin/index.html') }
      }
    }
  };
});
