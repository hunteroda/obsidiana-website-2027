import { readFile, mkdir, copyFile } from 'node:fs/promises';
const manifest = JSON.parse(await readFile(new URL('theme-source-manifest.json', import.meta.url), 'utf8'));
if (manifest.files.length < 10) throw new Error('Theme source inventory is incomplete.');
for (const entry of manifest.files) {
  if (!/^[a-zA-Z0-9./_-]+$/.test(entry.themePath) || entry.themePath.includes('..')) throw new Error('Unexpected theme path.');
  const target = new URL(`.theme-build/obsidiana/${entry.themePath}`, import.meta.url);
  await mkdir(new URL('.', target), { recursive: true });
  await copyFile(new URL(entry.file, import.meta.url), target);
}
console.log('Imported theme code prepared in .theme-build/obsidiana/. This is NOT a complete migration or deployment.');
console.log('WordPress database, page assignments, plugin settings, uploaded media and theme images must be checked in staging.');
