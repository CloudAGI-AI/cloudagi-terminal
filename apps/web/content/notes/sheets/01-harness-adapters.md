# Page 1: Harness adapters, tested on our own desk

Audience: engineering leads and founders deciding whether a local open model can do real agent work. Tone: plain, measured, first person plural. Every number below is final; copy exactly, add none.

## One-line summary
A coding model can be trained to fit the exact tool loop it runs in. We tested a published adapter on our own tasks: close pass rates, about 16% fewer output tokens, and not yet statistically certain.

## The idea (source: Hugging Face blog "harness adapters", huggingface.co/blog/harness-hub/harness-adapters, and the TRL AsyncGRPO docs)
- A "harness" is the loop around a model: the prompt, the tools (read, edit, shell), and the rules for when to stop. The same model behaves differently in different harnesses.
- A harness adapter is a small add-on (a LoRA, about 14 MB for a 35B-parameter model) trained while the model works inside one unmodified harness.
- Training loop, in order: (1) the harness runs real tasks in a sandbox; (2) a proxy records the exact tokens the model produced; (3) a verifier checks whether the task was solved; (4) reward = solved, plus a small bonus for using fewer tool calls; (5) a reinforcement-learning trainer (AsyncGRPO: rollouts and updates run separately) updates only the adapter.
- Task filtering matters: of 1,127 candidate tasks, 858 passed validation; 151 were always solved and 120 never solved, so neither teaches anything. Training uses the tasks the model solves only sometimes.

## What the authors report
- Older base (27B), one attempt: SWE-bench Pro in the pi harness 40.0% to 64.0%; Terminal-Bench 2.1 40.0% to 56.5%. Tool calls fall 53 to 72% on tasks both versions solve.
- Newer base (35B, the one we run): no pass-rate difference outside the error bars; output tokens per solved attempt fall 9 to 11% on Terminal-Bench and 19 to 33% on SWE-bench Pro. The card calls it a preview.
- Lesson: the better the base model already fits the harness, the more the gain shifts from "solves more" to "solves it with less".

## What we measured
- Setup: one desktop machine (Apple silicon, 64 GB), the 35B open model quantised to 4 bits, served locally; the pi coding agent; 14 of our own task templates (bug hunts, log analysis, data joins, a security review, a git bisect), 2 attempts each per block, blocks alternated between base and adapter.
- Result, 28 runs each: base 26 of 28 passed, adapter 27 of 28.
- Output tokens, adapter divided by base, paired by task: 0.84 (95% interval 0.63 to 1.09). Lower on 13 of 14 tasks. Tool calls 0.91 (0.77 to 1.05). Wall time 0.92 (0.69 to 1.22).
- One task went the other way: git bisect used 948 tokens with the base and 2,106 with the adapter.
- Memory: the adapter instance held 33 GB against 26.4 GB for the base.
- Honest limits: the interval still includes "no change"; the adapter was trained on full-precision weights and we run a 4-bit copy, which its authors did not test; 14 task templates is small. A second, quieter run is in progress.

## What went wrong on the way (keep this section; it is why readers will trust the rest)
- Our first two runs were invalid. Two copies of the model were loaded at once and the graphics memory ran out; the failures looked like model failures. We now refuse to count any block where the server log shows a memory error, and we run one model at a time.

## Takeaways for a team
1. Measure on your own tasks; public benchmark gains did not transfer one to one.
2. Count tokens and tool calls, not only pass rate: on a local model they are your latency.
3. Write the invalid-run rule before the run.

Diagrams wanted: (a) the training loop as a five-step cycle; (b) a paired dot plot of output tokens per task, base against adapter, 14 rows, with the one task that went up marked (use only these two known values: git bisect 948 to 2,106; for the other 13 rows draw a schematic "lower" marker without numbers, and label the chart "schematic, 13 of 14 lower"); (c) a bar for the 0.84 ratio with its interval 0.63 to 1.09 crossing the 1.0 line.
