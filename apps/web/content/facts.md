# Facts behind this site

Every claim in the site's own pages cites one of the lines below, and a test checks each claim's numbers against the facts it cites. The notes under /notes are published as written; each note's figures trace to its own fact sheet (content/notes/sheets in the site's source).
Quotes from product sites were taken on 21 December 2026; follow the source link to check them.

## Sources

- `brief`: CloudAGI's own brief for this site and its update of 21 December 2026 (internal).
- `arya`: what the founder told us for this site on 22 and 28 December 2026 (internal).
- `rules`: CloudAGI's working rules for its agents, set up in December 2026 (internal).
- `test`: tests of the /lab terminal on 28 December 2026, in Chrome on a Mac, against a local server sending the same headers.
- `notes`: the published notes on /notes, with their fact sheets in the site's source.

## Company

- **company-what**: CloudAGI is a one-person, AI-native agency based in India. It provides AI-native solutions to small, medium and enterprise business owners.
  Source: arya
- **company-legal**: The legal name is CloudAGI Technologies Private Limited, registered in India, in Hyderabad.
  Source: arya
- **company-contact**: Clients and applicants write to cloudagi.ai@gmail.com.
  Source: arya
- **company-whatsapp**: Business WhatsApp number: +1 878 228 0111.
  Source: arya
- **company-method**: We identify the problem, build the solution and take it to market: business, technology and AI together.
  Source: arya
- **company-tools**: We help find the best tools for the job and build a customised solution.
  Source: arya
- **company-channels**: YouTube, Instagram, X, LinkedIn, Reddit and Discord channels are planned. None is open yet.
  Source: arya
- **resources-how**: The tools on /resources are open source or source-available projects. Stars, licences and last update dates come from GitHub on the date shown on the page. We have not tested every tool.
  Source: arya
- **company-offers**: Nothing is on sale at a listed price yet. The two ways in are "contact us" and "work with us".
  Source: arya
- **founder-name**: The founder is Arya Teja Rudraraju, an agentic engineer in Hyderabad, India, who also founded LeSearch AI.
  Source: https://github.com/aryateja2106
- **founder-links**: The founder's public pages are github.com/aryateja2106, x.com/r_aryateja and www.aryateja.com, as listed on the GitHub profile.
  Source: https://github.com/aryateja2106
- **resources-source**: GitHub Awesome (githubawesome.com) is one of the places we look for new tools.
  Source: arya
- **company-today**: CloudAGI is one person today, the founder, helping a handful of clients bring AI into their business and operations.
  Source: arya
- **model-yc**: CloudAGI is an AI-native service company in Y Combinator's sense: companies that don't sell a tool to help you do the work: they just do the work.
  Source: brief
- **model-outcomes**: We sell outcomes, not seats or hours.
  Source: brief
- **model-pricing**: We price per unit of work or per outcome: one price per finished unit of work.
  Source: brief
- **model-variance**: Variance, throughput and cycle time are the product; consistent output matters more than speed.
  Source: brief
- **model-publish**: We publish our error rates and limits.
  Source: brief
- **model-loop**: People stay in the loop where quality or judgment needs them, and we say where.
  Source: brief
- **model-pilots**: We start with small, capped pilots.
  Source: brief
- **model-few**: We run few pilots at a time.
  Source: brief
- **work-list**: Work done through CloudAGI today: AquaLekka, nl2shell.com and LeSearch AI.
  Source: brief
- **students-topics**: Students and builders write to us wanting to work on multi-agent orchestration, LeSearch AI and shrimp tech.
  Source: brief
- **discord-plan**: A Discord community run by agents and humans is planned. No server or invite exists yet.
  Source: brief

## How the work gets done

- **how-split**: Agents plan, build, review and verify; humans decide.
  Source: brief
- **how-judge**: The judge is fixed before the work starts: a test, a benchmark, a held-out set or another model's review, never the author's own opinion. We report the number reached against the target, also when it falls short.
  Source: rules
- **how-ladder**: A lead agent plans and splits the work; cheaper models do the reading and routine work; hard problems go to a stronger model.
  Source: rules
- **how-review**: Before a merge, a model from a different vendor reviews the change.
  Source: rules
- **how-review-proof**: In December 2026 that outside review found security bugs that two reviews by the building model had missed.
  Source: rules
- **how-gate**: Before any push, a gate checks exactly that commit in a clean copy and blocks a push that carries a secret.
  Source: rules
- **how-money**: A change to money, payments, refunds, stock, credit or permissions needs a written rule that checks it.
  Source: rules
- **how-person**: A person says yes before a payment, a production release or an app store submission, and before anything is deleted.
  Source: rules
- **how-site**: This site was built by agents; production happens only after a person says yes to a preview.
  Source: brief

## AquaLekka

- **aq-what**: "AquaLekka is a farm accounts app for shrimp and fish farmers in India. Record expenses, feed, labour and harvest for each tank by speaking in Telugu, Hindi or English."
  Source: https://aqualekka.com/about
- **aq-save**: "The gumasta says what was bought, paid or done, the app prepares a draft, and nothing is saved until someone checks it and taps Save."
  Source: https://aqualekka.com/about
- **aq-where**: "It is built around shrimp farms near Narsapur and Bhimavaram in coastal Andhra Pradesh, and the assistant speaks West Godavari Telugu as well as Hindi and English."
  Source: https://aqualekka.com/about
- **aq-offline**: "Typed entries save on the phone without signal and sync later."
  Source: https://aqualekka.com/about
- **aq-status**: "Free during the pilot. No card needed."
  Source: https://aqualekka.com/about

## nl2shell

- **nl-what**: "Translate plain English to shell commands with a 400MB model that runs locally."
  Source: https://nl2shell.com
- **nl-open**: "Open source · MIT licensed · 400MB model" and "MIT licensed. 800M parameter model. 12,834 training pairs."
  Source: https://nl2shell.com
- **nl-mcp**: "NL2Shell exposes an MCP (Model Context Protocol) endpoint. Claude Code, Cursor, Windsurf, and any MCP-compatible agent can use it as a tool"
  Source: https://nl2shell.com
- **nl-brief**: nl2shell.com is where we build our own local models.
  Source: brief
- **nl-model**: The model is published at https://huggingface.co/AryaYT/nl2shell-0.8b (linked from nl2shell.com).
  Source: https://nl2shell.com

## LeSearch Mesh

- **ls-company**: LeSearch AI is its own US company, registered through Stripe Atlas. Its app is LeSearch Mesh, at lesearch.ai.
  Source: brief
- **ls-what**: "See your machine on your watch. And drive it. Coding agents run on your Mac and your Pi. When one stops to ask, your wrist buzzes and you tap the answer. No server of ours in between."
  Source: https://lesearch.ai
- **ls-status**: "0.8.0 · free beta, rough edges · iPhone and Apple Watch"
  Source: https://lesearch.ai
- **ls-latency**: "Terminal round trip 6 ms over loopback, 38 ms to the Pi over Tailscale."
  Source: https://lesearch.ai
- **ls-issues**: "Sent reports become public issues labeled from-users at https://github.com/LeSearch-AI/mesh/issues"
  Source: https://lesearch.ai/getting-started
- **ls-repo**: The code is at https://github.com/LeSearch-AI/mesh (linked from lesearch.ai).
  Source: https://lesearch.ai

## Notes

- **notes-intro**: "We test agent claims on our own desk, publish the exact numbers, and show what broke along the way."
  Source: notes
- **n01-summary**: "We tested a published 14 MB LoRA harness adapter on a local 4-bit 35B model across 14 of our own task templates. Close pass rates, about 16% fewer output tokens, not yet statistically certain."
  Source: notes
- **n01-figures**: "27/28 vs 26/28 passed", "0.84× output tokens", "13 of 14 tasks lower".
  Source: notes
- **n02-summary**: "Route each task to a free local model first, let an independently run, sandboxed check decide, and escalate only failures. Two independent model reviews broke our first two versions."
  Source: notes
- **n02-figures**: "3 rungs", "51 s / 228 tokens first live fix", "21 unit + 104 integration tests".
  Source: notes
- **n03-why**: "We build a voice assistant for Telugu-speaking fish and shrimp farmers."
  Source: notes
- **n03-summary**: "Six open speech models tested on 200 FLEURS Telugu clips and 60 synthetic farm sentences. A phone-sized 120M model leads at 18.2% WER (12.3% lexical), while Whisper-Vaani leads on farm amounts."
  Source: notes
- **n03-figures**: "18.2% WER / 12.3% lexical", "4.9% CER (120M)", "87.0% vs 98.7% amounts".
  Source: notes

## The lab

- **lab-linux**: /lab runs a real Linux kernel, version 7.3.8, built to WebAssembly by the unkernel project, inside the visitor's browser tab.
  Source: test
- **lab-download**: Pressing Start downloads about 5.6 MB from this site, compressed. Nothing for the machine is downloaded before that.
  Source: test
- **lab-local**: Commands run in the visitor's browser. No server of ours runs them. The page needs no login or key and has no analytics.
  Source: test
- **lab-network**: The machine has only a loopback interface; the network is off. unkernel can reach the internet from a browser only through a relay (a Wisp proxy or Tailscale's relays), which we do not use.
  Source: test
- **lab-fresh**: Nothing in the machine is saved; a reset or a reload gives a fresh one.
  Source: test
- **lab-tools**: The machine is unkernel's base shell with BusyBox 1.37.0 tools. It has no package manager and no Python.
  Source: test
- **lab-keys**: In the terminal, Tab completes a name and Shift and Tab moves focus out. A link before the terminal moves focus past it.
  Source: test
- **lab-tested**: The Linux machine was tested in Chrome on a Mac.
  Source: test
- **lab-jspi**: The machine needs WebAssembly JSPI in the browser.
  Source: https://github.com/pithings/unkernel
- **lab-practice**: The practice shell is just-bash, a shell written in JavaScript. It is not Linux.
  Source: https://github.com/vercel-labs/just-bash
- **lab-licence**: The Linux kernel and BusyBox are under GPL-2.0.
  Source: https://github.com/pithings/unkernel/blob/8c60aa603a3e57e385b2abc7217702faf9a6cf81/THIRD-PARTY.md
