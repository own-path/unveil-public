import test from 'node:test';
import assert from 'node:assert/strict';
import { checkRelease } from './check-release-assets.mjs';

const names = [
  'latest.json', 'SHA256SUMS.txt', 'Unveil-linux-x64.AppImage',
  'Unveil-linux-x64.AppImage.sig', 'Unveil-linux-x64.deb',
  'Unveil-macos-arm64.app.tar.gz', 'Unveil-macos-arm64.app.tar.gz.sig',
  'Unveil-macos-arm64.dmg', 'Unveil-macos-x64.app.tar.gz',
  'Unveil-macos-x64.app.tar.gz.sig', 'Unveil-macos-x64.dmg',
  'Unveil-windows-x64-setup.exe', 'Unveil-windows-x64-setup.exe.sig',
];
const release = () => ({
  tag_name: 'desktop-v0.1.85', draft: false,
  assets: names.map(name => ({ name, state: 'uploaded', size: 1 })),
});

test('accepts the complete published desktop asset set', () => {
  assert.deepEqual(checkRelease(release()), []);
});
test('rejects extra, duplicate, missing and incomplete assets', () => {
  const sample = release();
  sample.assets.pop();
  sample.assets.push(sample.assets[0], { name: 'source.tar.gz', state: 'uploaded', size: 1 });
  sample.assets[1].size = 0;
  const errors = checkRelease(sample);
  assert.ok(errors.includes('Unexpected asset: source.tar.gz'));
  assert.ok(errors.includes('Duplicate asset: latest.json'));
  assert.ok(errors.includes('Missing asset: Unveil-windows-x64-setup.exe.sig'));
  assert.ok(errors.includes('Invalid asset state or size: SHA256SUMS.txt'));
});
test('rejects drafts and non-desktop releases', () => {
  assert.ok(checkRelease({ ...release(), draft: true }).length);
  assert.ok(checkRelease({ ...release(), tag_name: 'v0.1.85' }).length);
});
