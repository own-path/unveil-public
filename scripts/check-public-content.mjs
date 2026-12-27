import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export function checkEntries(entries, allowed) {
  const errors = [];
  const seen = new Set();
  for (const { path, mode, stage } of entries) {
    if (stage !== '0') errors.push(`Unmerged entry: ${path}`);
    if (mode !== '100644' && mode !== '100755') errors.push(`Unsupported mode: ${path}`);
    if (!allowed.has(path)) errors.push(`Unexpected public file: ${path}`);
    if (seen.has(path)) errors.push(`Duplicate entry: ${path}`);
    seen.add(path);
  }
  for (const path of allowed) if (!seen.has(path)) errors.push(`Missing public file: ${path}`);
  return errors;
}

export function parseIndex(index) {
  return index.split('\0').filter(Boolean).map(record => {
    const match = /^(\d+) [a-f0-9]+ (\d)\t([\s\S]+)$/.exec(record);
    if (!match) throw new Error('Invalid git index entry');
    return { mode: match[1], stage: match[2], path: match[3] };
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = fileURLToPath(new URL('../', import.meta.url));
  const allowed = new Set(readFileSync(new URL('./public-files.txt', import.meta.url), 'utf8').trimEnd().split('\n'));
  const index = execFileSync('git', ['ls-files', '--stage', '-z'], { cwd: root, encoding: 'utf8' });
  const errors = checkEntries(parseIndex(index), allowed);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`Public content paths verified (${allowed.size} files).`);
  }
}
