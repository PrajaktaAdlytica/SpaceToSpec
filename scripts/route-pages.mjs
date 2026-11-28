import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { knownRoutes, pages, products, audiences } from '../src/content.mjs';
import { cases } from '../src/records.mjs';

const output = new URL('../dist/client/', import.meta.url);
const shell = await readFile(new URL('index.html', output), 'utf8');
const source = new Map([...Object.entries(pages), ...[...products, ...audiences].map(page => [page.path, page]), ...Object.values(cases).map(record => [record.route, { name: record.title, intro: record.description }]), ['/demo/buyer-account', { name: 'Simulated buyer account', intro:'Inspect the fictional specification buyer, approval roles, catalog permission and next commercial action.' }]]);
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');

for (const path of knownRoutes.filter(route => route !== '/')) {
  const page = source.get(path);
  const name = escape(`SpaceToSpec — ${page.name}`);
  const intro = escape(page.intro);
  const html = shell.replace(/<title>[^<]*<\/title>/, `<title>${name}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_, prefix, end) => prefix + intro + end)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, (_, prefix, end) => prefix + name + end)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, (_, prefix, end) => prefix + intro + end);
  const file = join(fileURLToPath(output), path.slice(1), 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}
console.log(`Prepared ${knownRoutes.length} route entry points.`);
