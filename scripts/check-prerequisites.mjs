import assert from 'node:assert/strict';
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import vm from 'node:vm';

const chapter = readFileSync('chapters/00-javascript-typescript-prerequisites.md', 'utf8');
const source = readFileSync('examples/prerequisites/lab.ts', 'utf8');
const shown = chapter.match(/```ts\r?\n(\/\/ examples\/prerequisites\/lab\.ts\r?\n[\s\S]*?)```/)[1];
assert.equal(shown.replaceAll('\r\n','\n').trim(), source.replaceAll('\r\n','\n').trim(), 'Chapter lab matches runnable source');

const output = resolve('test-results/prerequisites');
mkdirSync(output, { recursive: true });
writeFileSync(resolve(output, 'package.json'), '{"type":"commonjs"}\n');
const typescript = [...chapter.matchAll(/```ts\r?\n([\s\S]*?)```/g)].map(match => match[1]);
const standalone = typescript.filter(code => !code.includes("from '@angular/") && !code.startsWith('// models.ts') && !code.startsWith('// consumer.ts'));
const snippetFiles = standalone.map((code, index) => {
  const file = resolve(output, `snippet-${index}.ts`);
  writeFileSync(file, 'export {};\n' + code);
  return file;
});
writeFileSync(resolve(output, 'models.ts'), typescript.find(code => code.startsWith('// models.ts')));
writeFileSync(resolve(output, 'consumer.ts'), typescript.find(code => code.startsWith('// consumer.ts')));
execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', ...snippetFiles, resolve(output, 'consumer.ts'), '--strict', '--target', 'ES2022', '--module', 'commonjs', '--lib', 'ES2022,DOM', '--skipLibCheck', '--noEmit'], { stdio:'inherit' });
execFileSync(process.execPath, ['node_modules/typescript/bin/tsc', 'examples/prerequisites/lab.ts', '--strict', '--noUncheckedIndexedAccess', '--target', 'ES2022', '--module', 'commonjs', '--skipLibCheck', '--noEmitOnError', '--outDir', output], { stdio: 'inherit' });
const require = createRequire(import.meta.url);
const { loadHistory, appendHistory, total, isEntry } = require(resolve(output, 'lab.js'));
const checks = [];
const check = (name, action) => { action(); checks.push(name); };
check('Valid history becomes ready and normalizes extra fields', () => {
  assert.deepEqual(loadHistory('[{"id":"a","result":5,"extra":true}]'), { kind: 'ready', entries: [{ id:'a', result:5 }] });
});
check('Empty history is valid and totals zero', () => {
  assert.deepEqual(loadHistory('[]'), { kind:'ready', entries:[] });
  assert.equal(total([]), 0);
});
for (const [name, text, message] of [
  ['Malformed JSON', '{', 'Invalid JSON'],
  ['Non-array payload', '{}', 'Expected an array'],
  ['Null payload', 'null', 'Expected an array'],
  ['Null record', '[null]', 'Invalid entry'],
  ['Missing fields', '[{}]', 'Invalid entry'],
  ['String result', '[{"id":"a","result":"5"}]', 'Invalid entry'],
  ['Blank ID', '[{"id":"  ","result":5}]', 'Invalid entry'],
  ['Non-finite number', '[{"id":"a","result":1e999}]', 'Invalid entry'],
  ['Duplicate ID', '[{"id":"a","result":1},{"id":"a","result":2}]', 'Duplicate ID'],
]) check(`${name} is rejected`, () => assert.deepEqual(loadHistory(text), { kind:'error', message }));
check('Runtime guard handles invalid primitives and zero', () => {
  for (const value of [null, undefined, 3, 'entry', [], { id:'a', result:NaN }, { id:'a', result:Infinity }]) assert.equal(isEntry(value), false);
  assert.equal(isEntry({ id:'zero', result:0 }), true);
});
check('Append preserves old data and publishes a new array', () => {
  const old = Object.freeze([Object.freeze({ id:'a', result:5 })]);
  const entry = { id:'b', result:12 };
  const next = appendHistory(old, entry);
  assert.notEqual(next, old);
  assert.equal(old.length, 1);
  assert.equal(next.length, 2);
  assert.equal(total(next), 17);
  entry.result = 99;
  assert.equal(next[1].result, 12, 'New entry is normalized into a separate record');
});
check('Append rejects duplicates and invalid runtime values', () => {
  assert.throws(() => appendHistory([{ id:'a', result:1 }], { id:'a', result:2 }), /Duplicate ID/);
  assert.throws(() => appendHistory([], { id:'b', result:'2' }), /Invalid entry/);
});

// Execute the authored JavaScript prediction blocks, rather than copies of them.
const javascript = [...chapter.matchAll(/```js\r?\n([\s\S]*?)```/g)].map(match => match[1]);
const outputs = [];
for (const code of javascript) {
  const logs = [];
  const pending = [];
  const context = vm.createContext({
    console: { log: (...values) => logs.push(values) },
    queueMicrotask,
    setTimeout(callback, delay) { pending.push(new Promise(resolve => setTimeout(() => { callback(); resolve(); }, delay))); },
  });
  vm.runInContext(code, context, { timeout: 1000 });
  await Promise.all(pending);
  await new Promise(resolve => setImmediate(resolve));
  outputs.push({ code, logs });
}
checks.push('JavaScript prediction examples execute without unexpected errors');
checks.push('Standalone TypeScript snippets and paired modules compile under strict checking');
check('Authored event-loop output is A B P Q T', () => {
  const eventLoop = outputs.find(example => example.code.includes("console.log('A')"));
  assert.deepEqual(eventLoop.logs.flat(), ['A','B','P','Q','T']);
});
check('Authored closure output is 1 2 1 and after', () => {
  const closure = outputs.find(example => example.code.includes('function createCounter'));
  assert.deepEqual(closure.logs, [[1,2,1],['after']]);
});
check('Authored async example prints started before 5', () => {
  const asyncExample = outputs.find(example => example.code.includes('async function demo'));
  assert.deepEqual(asyncExample.logs, [['started'],[5]]);
});
writeFileSync('test-results/prerequisite-checks.json', JSON.stringify({ checks, javascriptExamples: javascript.length, typescriptExamples: standalone.length + 2 }, null, 2));
console.log(`Passed ${checks.length} prerequisite checks; executed ${javascript.length} JavaScript examples, strictly checked ${standalone.length + 2} TypeScript examples and compiled the runnable lab.`);
