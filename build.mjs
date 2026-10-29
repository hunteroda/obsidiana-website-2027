import { mkdir, copyFile, writeFile } from 'node:fs/promises';
import { routes } from './preview.mjs';
for (const [route, source] of Object.entries(routes)) {
  const target = route.endsWith('/') ? `dist${route}index.html` : `dist${route}`;
  await mkdir(new URL(target.substring(0, target.lastIndexOf('/') + 1), import.meta.url), { recursive: true });
  await copyFile(new URL(source, import.meta.url), new URL(target, import.meta.url));
}
await writeFile(new URL('dist/robots.txt', import.meta.url), 'User-agent: *\nDisallow: /\n');
console.log('Development-only static preview built in dist/. No hosting or deployment action performed.');
