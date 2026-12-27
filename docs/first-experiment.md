# Run your first experiment

[Install Unveil](install.md) · [Return to the research example](../README.md#which-attention-heads-carry-the-answer)

## What changes when you restore a signal?

On macOS or Linux, open **Learn** and select **Does this activation matter?** The lab uses a small attention model that tries to repeat the first color. You can skip provider setup for this lab.

1. **Predict.** Given `red blue`, the model should answer *red*. If the input becomes `green blue`, what do you expect to happen to the probability of *red*? Write down your prediction before running the lab.
2. **Run.** Start the experiment. The lab measures the original and changed inputs, then copies a signal from the original input into the changed one.
3. **Compare.** Check whether patching the first position restores the probability of *red*. Compare that change with the control. If both changes are similar, the evidence for a special role at the first position is weak.
4. **Explain.** Save what you observed, what is still uncertain and one change you would test next. Compare runs at the same output scale before drawing a conclusion.

The example in onboarding uses sample data. The Learn lab computes its own results. In a team lab, choose which run to submit and whether to include your prediction and explanation.

## Investigate your own question

Open **New research**, choose a project and connect a model. You can use a signed-in CLI such as Claude Code or Codex. On macOS and Linux, you can also configure the bundled harness with an API provider or local model server. Some experiments require Python and additional model packages.

Try a planning question before committing compute.

> Does the order of two names affect which name the model predicts? Propose matched prompts, a control and a scoring rule. Show the plan and expected cost before running anything.

Review your draft before sending. A sent message starts a conversation. Once a study has a research record, use **Follow the evidence** to inspect its plan, runs and findings. Check which model and prompts were tested before generalizing the result.
