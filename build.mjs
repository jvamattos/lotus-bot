// Monta a pasta public/ que o Vercel publica: as páginas, o CSS e as fontes (copiadas do npm,
// para serem servidas pelo próprio site, sem depender de CDN de terceiros).
import { copyFileSync, mkdirSync, rmSync } from 'node:fs';

rmSync('public', { recursive: true, force: true });
mkdirSync('public');
for (const file of ['terms.html', 'privacy.html', 'site.css']) copyFileSync(file, `public/${file}`);
const fonts = {
  '@fontsource-variable/figtree': 'figtree-latin-wght-normal.woff2',
  '@fontsource-variable/bricolage-grotesque': 'bricolage-grotesque-latin-wght-normal.woff2',
};
for (const [pkg, file] of Object.entries(fonts)) {
  copyFileSync(`node_modules/${pkg}/files/${file}`, `public/${file}`);
}
