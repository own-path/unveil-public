# Unveil

Unveil is a desktop workspace for studying how models behave. Ask a question, compare an experiment with a control, and trace a finding back to the run that produced it.

**[Download Unveil](https://github.com/own-path/unveil-public/releases/latest)** · [Installation](docs/install.md) · [First experiment](docs/first-experiment.md) · [Release history](https://github.com/own-path/unveil-public/releases)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/unveil-start-dark-preview.png">
  <img src="docs/images/unveil-start-preview.png" width="100%" alt="Unveil’s New research window with the Ukiyo curtain background. A draft asks which attention heads help the model predict the correct name.">
</picture>

**New research** · Ukiyo curtain [light](https://raw.githubusercontent.com/own-path/unveil-public/main/docs/images/unveil-start.png) / [dark](https://raw.githubusercontent.com/own-path/unveil-public/main/docs/images/unveil-start-dark.png) · Quiet shader [light](https://raw.githubusercontent.com/own-path/unveil-public/main/docs/images/unveil-quiet.png) / [dark](https://raw.githubusercontent.com/own-path/unveil-public/main/docs/images/unveil-quiet-dark.png)

## Download

| Platform | Download | Install |
| --- | --- | --- |
| macOS, Apple Silicon | [Unveil-macos-arm64.dmg](https://github.com/own-path/unveil-public/releases/latest/download/Unveil-macos-arm64.dmg) | Open the disk image and drag Unveil to Applications. |
| macOS, Intel | [Unveil-macos-x64.dmg](https://github.com/own-path/unveil-public/releases/latest/download/Unveil-macos-x64.dmg) | Open the disk image and drag Unveil to Applications. |
| Linux x86_64 (Debian, Ubuntu) | [Unveil-linux-x64.deb](https://github.com/own-path/unveil-public/releases/latest/download/Unveil-linux-x64.deb) | `sudo apt install ./Unveil-linux-x64.deb` |
| Linux x86_64 (AppImage) | [Unveil-linux-x64.AppImage](https://github.com/own-path/unveil-public/releases/latest/download/Unveil-linux-x64.AppImage) | `chmod +x Unveil-linux-x64.AppImage`, then run it. |
| Windows x86_64 | [Unveil-windows-x64-setup.exe](https://github.com/own-path/unveil-public/releases/latest/download/Unveil-windows-x64-setup.exe) | Run the installer. It installs for the current user. |

For macOS, choose **Apple menu → About This Mac**. If it lists an Apple chip, use Apple Silicon. If it lists an Intel processor, use Intel.

[Check your download and review first-launch requirements](docs/install.md#verify-the-download)

## Try a small experiment

On macOS or Linux, open **Learn → Does this activation matter?** Predict how a small model will respond when the first color in its input changes. Restore one signal and compare the answer with a control. The built-in lab runs on your CPU without a model API key.

[Follow the lab step by step](docs/first-experiment.md) or use **New research** with a connected model to investigate your own question.

## Which attention heads carry the answer?

Imagine a model completing “When Mary and John went to the store, John gave a drink to …” with **Mary**. You think a small group of attention heads carries the name. How much of the answer can you recover by restoring their signals? Would a random group do just as well?

In this **sample project**, the proposed circuit recovers more of the model’s preference for the correct name. The conversation keeps the comparison, its limits and the next question together. Both screenshots use illustrative data.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/unveil-conversation-dark.png">
  <img src="docs/images/unveil-conversation.png" width="100%" alt="Path patching in the sample project recovers 0.81 of the logit difference versus 0.04 for random heads. Accuracy on held-out templates is 91% versus 52%.">
</picture>

Full resolution · [Light](docs/images/unveil-conversation.png) · [Dark](docs/images/unveil-conversation-dark.png)

## What would change the conclusion?

Select a hypothesis in the graph to see its plans, runs, findings and caveats. Here, restoring the signal helped the model. The next experiment asks a different question. **Does the model still get the answer right when those heads are disabled?** Keep the prompts fixed and compare the drop against disabling random heads.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/unveil-graph-dark.png">
  <img src="docs/images/unveil-graph.png" width="100%" alt="The selected name mover hypothesis connects to patching experiments and caveats. Its detail panel suggests testing necessity with an ablation control.">
</picture>

Full resolution · [Light](docs/images/unveil-graph.png) · [Dark](docs/images/unveil-graph-dark.png)

On a phone, open the drawer to switch projects and resume a research chat.

| Phone view | Light | Dark |
| --- | --- | --- |
| Research conversation | [Open](docs/images/unveil-phone.png) | [Open](docs/images/unveil-phone-dark.png) |
| Project drawer | [Open](docs/images/unveil-drawer.png) | [Open](docs/images/unveil-drawer-dark.png) |

## Models, privacy and costs

Unveil saves research in your project folder. Your chosen model provider receives the content you send to it. Team conversations and shared submissions go to the team service. Review the material you share and where the experiment will run.

You can use a supported agent CLI, an API provider or a local model server. Windows supports agent CLIs. The built-in research harness ships on macOS and Linux. Model providers and cloud compute services may charge separately. A cost estimate is a planning aid, not a spending limit.

## Support

- [Installation and updates](docs/install.md) covers platform requirements, checksums and the older terminal app.
- [Report a problem](https://github.com/own-path/unveil-public/issues/new/choose) or [browse existing reports](https://github.com/own-path/unveil-public/issues). Keep private research, credentials and logs out of public reports.
- [Report a security concern privately](SECURITY.md).

This repository distributes the desktop app and its updates. The application source is private. [Proprietary license](LICENSE) · 4thWall Labs. Downloads are for your own use. Redistribution rights are reserved.
