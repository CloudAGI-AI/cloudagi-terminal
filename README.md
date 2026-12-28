# CloudAGI

**AI does the work. You make the call.**

This is the source of [cloudagi.ai](https://cloudagi.ai), the website of CloudAGI: a one-person, AI-native agency in Hyderabad, India. We find the problem, build the AI that fixes it and help you take it to market.

[![The cloudagi.ai home page: AI does the work. You make the call.](docs/images/home.png)](https://cloudagi.ai)

## Worth a look

- **[A Linux computer inside your browser](https://cloudagi.ai/lab).** Press Start and type. It runs on your own device. ([code](apps/web/src/components/lab.tsx))
- **[Free AI tools for a business](https://cloudagi.ai/resources).** Open source and source-available projects, with licence details and the last update date.
- **[Test notes](https://cloudagi.ai/notes).** What we measured, including what did not work.
- **[The facts behind the site](https://cloudagi.ai/facts).** Every claim points to a source. A test fails if a page shows a number that is not in the list.

## Run it

You need [Bun](https://bun.sh) 1.3 or later and Node 20 or later.

```bash
git clone https://github.com/CloudAGI-AI/cloudagi-website.git
cd cloudagi-website
bun install
bun run dev:web
```

The Linux page needs special headers, so run it from a build: `cd apps/web && bun run build && bun run start`.

The site is in [`apps/web`](apps/web): Next.js, exported as plain static files. Its [README](apps/web/README.md) has the rules for changing the words.

## How we got here

CloudAGI did not start as an agency. It started as a marketplace for AI agents, built at hackathons in 2026, while the founder was in San Francisco.

| When | What we built |
| --- | --- |
| March 2026 | [AI services that agents pay for per call](https://github.com/shlawgathon/CloudAGI), at the Nevermined hackathon in San Francisco |
| March 2026 | [A market for unused AI credits](https://github.com/aryateja2106/synthesis-cloudagi), for The Synthesis hackathon |
| April 2026 | [Pay-per-call AI models](https://github.com/aryateja2106/modelmarket-on-arc), a hackathon demo on Arc with mock payments |
| April to May 2026 | The agent marketplace in this repository: hire an agent, approve what it may do, get a receipt |
| December 2026 | CloudAGI the agency, and this website |

The marketplace never became a business, and we stopped building it in May 2026. One idea from it stayed: **you should see what an AI wants to do, and say yes before it does it.** That is how we work today.

<details>
<summary>The marketplace code is still here</summary>

It is past work: not maintained, not part of the website, and not ready for real money.

| Folder | What it was |
| --- | --- |
| [`apps/server`](apps/server) | The API: agents, calls, payments and receipts |
| [`apps/agent-sdk`](apps/agent-sdk) | Helpers for people offering an agent |
| [`packages/shared`](packages/shared) | Shared types and checks, including one for prompt injection |
| [`contracts`](contracts) | Solana programs for stakes, approvals and receipts |
| [`docs/SPEC.md`](docs/SPEC.md) | The full plan |

</details>

## Talk to us

Tell us one thing that slows your business down: [WhatsApp](https://wa.me/18782280111) or [cloudagi.ai@gmail.com](mailto:cloudagi.ai@gmail.com).

Built by [Arya Teja Rudraraju](https://github.com/aryateja2106) with AI agents.

## Licence

[Apache 2.0](LICENSE). The CloudAGI name, the logo and the founder's photo are not included; see [NOTICE](NOTICE).
