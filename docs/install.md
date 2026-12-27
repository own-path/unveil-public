# Install and update Unveil

[Choose a desktop installer](../README.md#download) · [Latest release](https://github.com/own-path/unveil-public/releases/latest)

## Verify the download

Download `SHA256SUMS.txt` from the same release as your installer. In the folder containing the installer, run the command for your platform, substituting your exact filename.

| Platform | Command |
| --- | --- |
| macOS | `shasum -a 256 Unveil-macos-arm64.dmg` |
| Linux | `sha256sum Unveil-linux-x64.deb` |
| Windows PowerShell | `Get-FileHash .\Unveil-windows-x64-setup.exe -Algorithm SHA256` |

Compare the full result with the entry for that filename. If it differs, discard the file and download it again from the release page.

## First launch

- **macOS**. Open the disk image, drag Unveil to Applications and launch it there. The app is not yet notarized. If macOS blocks it, review the warning in **System Settings → Privacy & Security**. Follow your organization's device policy.
- **Windows**. Use the x64 setup executable. It installs for the current user. Windows may warn because the installer does not have a Windows code signature.
- **Linux**. Use the Debian package or executable AppImage in a desktop session with WebKitGTK 4.1. The AppImage may also require FUSE.

If you are unsure about a warning, stop and [ask for help](https://github.com/own-path/unveil-public/issues/new/choose). Never include keys, private prompts or full logs.

## Updates

Unveil checks for updates and lets you choose when to install them. The updater verifies the package signature with a built-in key. This check is separate from operating system checks on first launch.

If an update is unavailable, check the [release history](https://github.com/own-path/unveil-public/releases) and compare it with your installed version. Download the matching installer if needed.

## Older terminal app

The [last terminal release](https://github.com/own-path/unveil-public/releases/tag/v2026.4.25) is archived for existing users. The repository's [install.sh](../install.sh) installs that older terminal app. Use the desktop downloads above for current features and updates.
