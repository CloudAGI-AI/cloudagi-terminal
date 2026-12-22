# Page 2: A ladder for agent work: cheap model first, proof before promotion

Audience: teams paying for frontier coding agents who want to cut the bill without trusting a weaker model blindly. Every number below is final; copy exactly, add none.

## One-line summary
Give each task to the cheapest agent first, let a check that the agent does not run decide, and pass only failures up to a stronger agent. Building the check was the hard part: two independent reviews broke our first two versions.

## The idea
- Three rungs: a local open model on our own machine (free per task), then a mid-priced cloud agent, then the strongest one.
- The caller supplies a task and a check (a command that exits 0 only when the work is right).
- The ladder runs the check itself, in a sandbox, on a clean copy. The agent never reports its own success.
- The check must fail before the agent starts. A check that already passes proves nothing.
- Every attempt leaves a record: which rung, pass or fail, tokens, tool calls, time. Those records later become training data for the local model.

## What a real run looks like
- First live task: a units-conversion bug. The local model fixed it in 51 seconds with 3 tool calls and 228 output tokens. The check passed; no paid model was called.

## How it was built
- One agent wrote it. A different model reviewed it with one instruction: break it.
- Review 1 found a way to pass without doing the work: the agent's copy shared the repository's internal git folder, so it could swap the checked code (through git's replace mechanism or a checkout hook). It also found that the check ran the agent's code outside any sandbox, that a quota error was recorded as a model failure, and that leftover processes survived.
- Review 2, on the fixed version: the agent could rewrite a protected test file while the check was running, and secrets from the host could leak into the next rung's prompt.
- Final state: 21 unit tests and 104 integration tests pass; protected files are read-only during the check; the check runs with a private home folder and an allow-list of environment variables; secrets are redacted from what is passed upward.
- Known limits we publish: code that the check itself imports can force a pass; a fully detached background process can outlive the check; every passing branch still gets a review before it is merged.

## Why this matters for cost
- A frontier agent is priced per token. Most routine chores (rename, small fix, log question) do not need one.
- The ladder turns "do we trust the small model?" into "did the check pass?", which a machine can answer.

## Takeaways for a team
1. The author of a change must not be the judge of it, and must not be able to edit the judge.
2. Have a second model attack the checker before you rely on it. Ours failed twice.
3. Record every attempt. Failures of the cheap rung are the most valuable training data you will ever get.

Diagrams wanted: (a) the ladder: task and check enter at the bottom, three rungs, an arrow up only on "check failed", a record written at every rung; (b) the sandbox: what the agent can write (its working copy) versus what only the check can read (protected tests, a clean copy); (c) a timeline of the two review rounds with what each found.
