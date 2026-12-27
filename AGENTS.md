# Public distribution

This repository owns public documentation, distribution assets and release
orchestration. The private own-path/unveil repository owns the platform and
SDK. Unveil-mobile owns the native mobile application. Coordinate interface
changes with the owning repository and record compatibility evidence for each
release.

Keep private source, credentials, raw logs and private research out of tracked
files and public artifacts. Public signing keys are permitted. Use synthetic,
sanitized material for examples and screenshots.

Run `node scripts/check-public-content.mjs` and
`node --test scripts/check-public-content.test.mjs scripts/check-release-assets.test.mjs`
after changes. The read-only audit also checks published release asset metadata. The exact
path allowlist requires explicit review when public files are added or removed.
Review file contents and provenance as well. The guard cannot establish that an
allowed file contains no private information.

Releases require review, signed update artifacts and immutable published
versions. Verify signatures, checksums and platform compatibility before
publication. Coordinate changes to canonical release tooling with its owner.
