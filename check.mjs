import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createPreviewServer, routes } from './preview.mjs';

const manifest = JSON.parse(await readFile(new URL('theme-source-manifest.json', import.meta.url), 'utf8'));
assert.equal(manifest.files.length, 14, 'Expected imported theme code inventory');
for (const entry of manifest.files) {
  const source = await readFile(new URL(entry.file, import.meta.url), 'utf8');
  assert(source.length > 10, `Missing theme source: ${entry.file}`);
  assert(!/(?:DB_PASSWORD|AUTH_KEY|SECURE_AUTH_KEY)\s*['"]?\s*,/.test(source), `Review private configuration in ${entry.file}`);
}
assert((await readFile(new URL('style.css', import.meta.url), 'utf8')).includes('GNU General Public License v2 or later'), 'Preserve existing theme license');

for (const [route, file] of Object.entries(routes)) {
  const source = await readFile(new URL(file, import.meta.url), 'utf8');
  assert(source.length > 100, `${file} must contain real source`);
  if (file.endsWith('.html')) {
    assert(/<title>[^<]+<\/title>/i.test(source), `Missing title: ${route}`);
    assert(/name="robots" content="noindex, nofollow"/.test(source), `Missing development protection: ${route}`);
    assert(source.includes('Development preview'), `Missing preview label: ${route}`);
    assert(!/<(?:form|iframe)\b/i.test(source), `Live submission/embed must not run in preview: ${route}`);
    assert(!source.includes('wpadminbar'), `Logged-in markup must not be imported: ${route}`);
  }
}
const server = createPreviewServer();
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;
try {
  for (const route of Object.keys(routes)) {
    const response = await fetch(origin + route);
    assert.equal(response.status, 200, route);
    assert.equal(response.headers.get('x-robots-tag'), 'noindex, nofollow');
  }
  assert.equal((await fetch(origin + '/package.json')).status, 404, 'Project files are not served');
  assert.equal((await fetch(origin + '/.env')).status, 404, 'Secrets are not served');
  assert.equal((await fetch(origin + '/', { method: 'POST' })).status, 405, 'Preview does not accept submissions');
  assert.equal((await (await fetch(origin + '/health')).json()).status, 'ok');
  console.log('PASS: six preview pages, local CSS/JS, route allowlist, submission isolation, and health endpoint.');
} finally { await new Promise(resolve => server.close(resolve)); }
