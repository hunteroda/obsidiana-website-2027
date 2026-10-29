import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export const routes = Object.freeze({
  '/': 'index.html', '/services/': 'page-services.html', '/about/': 'page-about.html',
  '/contact/': 'page-contact.html', '/terms-of-service/': 'page-terms-of-service.html',
  '/privacy-policy-2/': 'page-privacy-policy-2.html',
  '/tokenbridge.css': 'tokenbridge.css', '/tokenbridge.js': 'tokenbridge.js'
});

export function createPreviewServer() {
  return http.createServer(async (req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
    let pathname;
    try { pathname = new URL(req.url, 'http://localhost').pathname; } catch { res.writeHead(400); return res.end(); }
    if (pathname === '/health') { res.writeHead(200, { 'Content-Type': 'application/json' }); return res.end(JSON.stringify({ status: 'ok', mode: 'development-preview' })); }
    if (!routes[pathname] && routes[pathname + '/']) { res.writeHead(302, { Location: pathname + '/' }); return res.end(); }
    const file = routes[pathname];
    if (!file) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
    try {
      const body = await readFile(new URL(file, import.meta.url));
      res.writeHead(200, {
        'Content-Type': file.endsWith('.css') ? 'text/css; charset=utf-8' : file.endsWith('.js') ? 'text/javascript; charset=utf-8' : 'text/html; charset=utf-8',
        'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff'
      });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch { res.writeHead(500); res.end('Preview file unavailable'); }
  });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 3000);
  const server = createPreviewServer();
  server.listen(port, process.env.HOST || '0.0.0.0', () => console.log(`TokenBridge development preview: http://localhost:${server.address().port}`));
}
