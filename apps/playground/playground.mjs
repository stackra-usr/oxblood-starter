// Serve only the example's module graph. Build the same files for static hosting.
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import ts from 'typescript';
import { dirname, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '../..');
const modules = [
  'packages/core/src/index', 'packages/core/src/types',
  'packages/core/src/authoring.generated', 'packages/core/src/result',
  'examples/shipping.rule', 'examples/quote.query', 'apps/playground/src/main',
];
const files = new Map([['/index.html', () => readFileSync(new URL('index.html', import.meta.url))]]);
for (const name of modules) {
  files.set('/' + name + '.js', () => {
    const source = readFileSync(resolve(root, name + '.ts'), 'utf8');
    return ts.transpileModule(source, {
      fileName: name + '.ts',
      compilerOptions: {
        target: ts.ScriptTarget.ES2024,
        module: ts.ModuleKind.ESNext,
        rewriteRelativeImportExtensions: true,
        verbatimModuleSyntax: true,
      },
    }).outputText;
  });
}

if (process.argv[2] === 'build') {
  for (const [path, load] of files) {
    const dest = resolve(root, 'targets/playground', path.slice(1));
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, load());
  }
  console.log('Built targets/playground');
} else {
  const preview = process.argv[2] === 'preview';
  const output = resolve(root, 'targets/playground');
  if (preview && !existsSync(resolve(output, 'index.html'))) {
    console.error('Run npm run build before preview.');
    process.exit(1);
  }
  const server = createServer((req, res) => {
    const path = req.url.split('?')[0];
    const key = path === '/' ? '/index.html' : path;
    const load = files.get(key);
    if (!load) return res.writeHead(404).end();
    try {
      const body = preview ? readFileSync(resolve(output, key.slice(1))) : load();
      res.writeHead(200, {
        'Content-Type': path.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      }).end(body);
    } catch (error) {
      console.error(error);
      res.writeHead(500).end('Check the playground terminal for errors.');
    }
  });
  server.listen(Number(process.env.PORT ?? 4174), '127.0.0.1', () => {
    console.log((preview ? 'Static preview' : 'Oxblood playground') + ' http://127.0.0.1:' + server.address().port);
  });
}
