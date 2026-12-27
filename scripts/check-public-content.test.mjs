import test from 'node:test';
import assert from 'node:assert/strict';
import { checkEntries, parseIndex } from './check-public-content.mjs';

const entry = (path, mode = '100644', stage = '0') => ({ path, mode, stage });
test('accepts exactly the reviewed regular files', () => {
  assert.deepEqual(checkEntries([entry('README.md'), entry('install.sh', '100755')], new Set(['README.md', 'install.sh'])), []);
});
test('rejects private paths, missing files, symlinks and unmerged entries', () => {
  const errors = checkEntries([entry('src/private.ts'), entry('README.md', '120000', '1')], new Set(['README.md', 'LICENSE']));
  assert.deepEqual(errors, ['Unexpected public file: src/private.ts', 'Unmerged entry: README.md', 'Unsupported mode: README.md', 'Missing public file: LICENSE']);
});
test('parses NUL-delimited index paths without splitting whitespace', () => {
  assert.deepEqual(parseIndex('100644 abc123 0\tdocs/a b.md\0'), [entry('docs/a b.md')]);
  assert.throws(() => parseIndex('bad'));
});
