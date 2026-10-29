import { access } from 'node:fs/promises';
if (Number(process.versions.node.split('.')[0]) < 22) throw new Error('Use Node.js 22 or newer.');
for (const file of ['package.json', 'index.html', 'tokenbridge.css', 'tokenbridge.js']) await access(new URL(file, import.meta.url));
console.log(`TokenBridge environment ready on Node ${process.versions.node}. No third-party packages or credentials required.`);
console.log('Validate: npm run check | Preview: npm run dev | Build: npm run build');
