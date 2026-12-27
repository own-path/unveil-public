import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const expected = new Set([
  'latest.json',
  'SHA256SUMS.txt',
  'Unveil-linux-x64.AppImage',
  'Unveil-linux-x64.AppImage.sig',
  'Unveil-linux-x64.deb',
  'Unveil-macos-arm64.app.tar.gz',
  'Unveil-macos-arm64.app.tar.gz.sig',
  'Unveil-macos-arm64.dmg',
  'Unveil-macos-x64.app.tar.gz',
  'Unveil-macos-x64.app.tar.gz.sig',
  'Unveil-macos-x64.dmg',
  'Unveil-windows-x64-setup.exe',
  'Unveil-windows-x64-setup.exe.sig',
]);

export function checkRelease(release) {
  if (!release || !/^desktop-v\d+\.\d+\.\d+$/.test(release.tag_name ?? '') ||
      release.draft !== false || !Array.isArray(release.assets)) {
    return ['Expected a published desktop release with an asset list'];
  }
  const errors = [];
  const seen = new Set();
  for (const asset of release.assets) {
    if (!asset || typeof asset.name !== 'string') {
      errors.push('Invalid asset metadata');
      continue;
    }
    if (!expected.has(asset.name)) errors.push(`Unexpected asset: ${asset.name}`);
    if (seen.has(asset.name)) errors.push(`Duplicate asset: ${asset.name}`);
    if (asset.state !== 'uploaded' || !Number.isSafeInteger(asset.size) || asset.size <= 0) {
      errors.push(`Invalid asset state or size: ${asset.name}`);
    }
    seen.add(asset.name);
  }
  for (const name of expected) if (!seen.has(name)) errors.push(`Missing asset: ${name}`);
  return errors;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const release = JSON.parse(readFileSync(0, 'utf8'));
  const errors = checkRelease(release);
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`Asset metadata verified for ${release.tag_name}.`);
  }
}
