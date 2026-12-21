/**
 * Every claim on the site, each citing ids in content/facts.md.
 * tests/claims.test.ts fails if an id is missing or a number is not in the cited facts.
 * Plain strings (not Claims) are instructions or labels, not statements of fact.
 */
export type Claim = { readonly text: string; readonly facts: readonly string[] };

const c = (text: string, ...facts: string[]): Claim => ({ text, facts });

export type Step = { name: string; who: string; person: boolean; what: Claim };
export type LinkOut = { label: string; href: string };

export const site = {
  name: "CloudAGI",
  title: c("CloudAGI: AI work, priced per finished unit", "model-pricing"),
  url: "https://cloudagi.ai",
  description: c(
    "CloudAGI is an AI consulting and services company based in India. Agents plan, build, review and verify the work; people decide; you pay per finished unit of work.",
    "company-what",
    "how-split",
    "model-pricing",
  ),
  footer: c("CloudAGI is an AI consulting and services company based in India.", "company-what"),
};

export const home = {
  title: c("We do the AI work. You pay for each finished unit of it.", "model-yc", "model-pricing"),
  lead: [
    c("CloudAGI is an AI consulting and services company based in India.", "company-what"),
    c("We don’t sell you a tool for the work; we do the work.", "model-yc"),
    c(
      "Agents plan, build, review and verify it, people make the calls, and you pay per finished unit of work, not for seats or hours.",
      "how-split",
      "model-outcomes",
      "model-pricing",
    ),
  ],
  lineIntro: c(
    "This is the line our work goes down. Agents plan, build, review and verify; a person decides where judgment is needed, and we say where.",
    "how-split",
    "model-loop",
  ),
  steps: [
    {
      name: "Plan",
      who: "Lead agent",
      person: false,
      what: c(
        "Splits the work and fixes how it will be judged before anything is built: a test, a benchmark, a held-out set or another model’s review, never the author’s own opinion.",
        "how-judge",
        "how-ladder",
      ),
    },
    {
      name: "Build",
      who: "Agents",
      person: false,
      what: c(
        "Cheaper models do the reading and routine work; hard problems go to a stronger model.",
        "how-ladder",
      ),
    },
    {
      name: "Review",
      who: "A model from another vendor",
      person: false,
      what: c(
        "Reviews the change before it is merged. In December 2026 this review found security bugs that two reviews by the building model had missed.",
        "how-review",
        "how-review-proof",
      ),
    },
    {
      name: "Verify",
      who: "An automatic gate",
      person: false,
      what: c(
        "Checks the exact commit in a clean copy and blocks it if it carries a secret. Changes to money, payments, stock or permissions also need a written rule that checks them.",
        "how-gate",
        "how-money",
      ),
    },
    {
      name: "Decide",
      who: "A person",
      person: true,
      what: c(
        "Says yes before a payment, a production release or an app store submission, and before anything is deleted.",
        "how-person",
      ),
    },
  ] satisfies Step[],
  lineSite: c(
    "This site was built by agents, and it reaches production only after a person says yes to the preview.",
    "how-site",
  ),
  terms: [
    c(
      "One price per finished unit of work, not per seat or per hour.",
      "model-pricing",
      "model-outcomes",
    ),
    c(
      "Variance, throughput and cycle time are what we sell; consistent output matters more than speed. We publish our error rates and limits.",
      "model-variance",
      "model-publish",
    ),
    c("We start with small, capped pilots, and run few at a time.", "model-pilots", "model-few"),
  ],
  pilot: [
    c(
      "Before work starts, we fix how a finished unit will be judged: a test, a benchmark, a held-out set or another model’s review.",
      "how-judge",
    ),
    c("We start with a small, capped pilot.", "model-pilots"),
    c("We report the number reached against the target, also when it falls short.", "how-judge"),
  ],
  proofIntro: c(
    "We test agent claims on our own desk, publish the exact numbers, and show what broke along the way.",
    "notes-intro",
    "model-publish",
  ),
  proof: [
    {
      href: "/notes/harness-adapters",
      title: "Harness adapters, tested on our own desk",
      figure: c("27/28 vs 26/28 passed", "n01-figures"),
      summary: c(
        "We tested a published 14 MB LoRA harness adapter on a local 4-bit 35B model across 14 of our own task templates: close pass rates and about 16% fewer output tokens, not yet statistically certain.",
        "n01-summary",
      ),
    },
    {
      href: "/notes/agent-ladder",
      title: "A ladder for agent work: cheap model first, proof before promotion",
      figure: c("51 s / 228 tokens first live fix", "n02-figures"),
      summary: c(
        "Route each task to a free local model first, let a sandboxed check decide, and escalate only failures. Two independent model reviews broke our first two versions.",
        "n02-summary",
      ),
    },
    {
      href: "/notes/telugu-asr",
      title: "Telugu speech recognition: what open models can do today, measured",
      figure: c("18.2% WER / 12.3% lexical", "n03-figures"),
      summary: c(
        "Six open speech models tested on 200 FLEURS Telugu clips and 60 synthetic farm sentences. A phone-sized 120M model leads at 18.2% WER (12.3% lexical), while Whisper-Vaani leads on farm amounts.",
        "n03-summary",
      ),
    },
  ],
  built: [
    {
      name: "AquaLekka",
      line: c(
        "Farm accounts for shrimp and fish farmers, kept by speaking Telugu, Hindi or English.",
        "aq-what",
      ),
    },
    {
      name: "nl2shell",
      line: c("Plain English to shell commands, with a 400MB model that runs locally.", "nl-what"),
    },
    {
      name: "LeSearch Mesh",
      line: c(
        "When a coding agent stops to ask, your watch buzzes and you tap the answer.",
        "ls-what",
      ),
    },
  ],
  join: c(
    "Students and builders write to us wanting to work on multi-agent orchestration, LeSearch AI and shrimp farm tech.",
    "students-topics",
  ),
};

export type Product = {
  name: string;
  anchor: string;
  line: Claim;
  by?: Claim;
  points: Claim[];
  status: Claim;
  links: LinkOut[];
};

export const work = {
  notes: c(
    "We publish our measurements as notes, with the exact numbers and what broke along the way.",
    "notes-intro",
    "model-publish",
  ),
  intro: c("Work done through CloudAGI today.", "work-list"),
  products: [
    {
      name: "AquaLekka",
      anchor: "aqualekka",
      line: c("Farm accounts for shrimp and fish farmers, kept by voice.", "aq-what"),
      points: [
        c(
          "A farm accounts app for shrimp and fish farmers in India: expenses, feed, labour and harvest for each tank, recorded by speaking Telugu, Hindi or English.",
          "aq-what",
        ),
        c(
          "The gumasta says what was bought, paid or done, the app prepares a draft, and nothing is saved until someone checks it and taps Save.",
          "aq-save",
        ),
        c(
          "Built around shrimp farms near Narsapur and Bhimavaram in coastal Andhra Pradesh; the assistant speaks West Godavari Telugu.",
          "aq-where",
        ),
        c("Typed entries save on the phone without signal and sync later.", "aq-offline"),
      ],
      status: c("Free during the pilot. No card needed.", "aq-status"),
      links: [{ label: "aqualekka.com", href: "https://aqualekka.com" }],
    },
    {
      name: "nl2shell",
      anchor: "nl2shell",
      line: c("Our own local model: plain English in, shell command out.", "nl-brief", "nl-what"),
      points: [
        c(
          "Translates plain English to shell commands with a 400MB model that runs locally.",
          "nl-what",
        ),
        c(
          "Open source and MIT licensed: an 800M parameter model and 12,834 training pairs.",
          "nl-open",
        ),
        c(
          "It exposes an MCP endpoint, so Claude Code, Cursor and other MCP-compatible agents can use it as a tool.",
          "nl-mcp",
        ),
      ],
      status: c("Open source, MIT licensed.", "nl-open"),
      links: [
        { label: "nl2shell.com", href: "https://nl2shell.com" },
        { label: "Model on Hugging Face", href: "https://huggingface.co/AryaYT/nl2shell-0.8b" },
      ],
    },
    {
      name: "LeSearch Mesh",
      anchor: "lesearch",
      line: c("See your machine on your watch, and drive it.", "ls-what"),
      by: c(
        "An app from LeSearch AI, its own US company, registered through Stripe Atlas.",
        "ls-company",
      ),
      points: [
        c(
          "Coding agents run on your Mac and your Pi. When one stops to ask, your wrist buzzes and you tap the answer. No server of ours in between.",
          "ls-what",
        ),
        c("Terminal round trip: 6 ms over loopback, 38 ms to the Pi over Tailscale.", "ls-latency"),
        c("Reports sent from the app become public issues on GitHub.", "ls-issues"),
      ],
      status: c("0.8.0: a free beta, rough edges, for iPhone and Apple Watch.", "ls-status"),
      links: [
        { label: "lesearch.ai", href: "https://lesearch.ai" },
        { label: "Code on GitHub", href: "https://github.com/LeSearch-AI/mesh" },
      ],
    },
  ] satisfies Product[],
};

export type Track = { name: string; anchor: string; what: Claim[]; links: LinkOut[] };

export const join = {
  intro: c(
    "Students and builders write to us wanting to work on multi-agent orchestration, LeSearch AI and shrimp farm tech. Here is what we have built and published on each.",
    "students-topics",
    "work-list",
  ),
  tracks: [
    {
      name: "Multi-agent orchestration",
      anchor: "orchestration",
      what: [
        c(
          "A lead agent plans and splits the work; cheaper models do the reading and routine work; hard problems go to a stronger model.",
          "how-ladder",
        ),
        c(
          "Our ladder note routes each task to a free local model first, lets a sandboxed check decide, and escalates only failures; two independent model reviews broke our first two versions.",
          "n02-summary",
        ),
        c(
          "We also test published agent claims on our own desk, such as a harness adapter for a local model.",
          "notes-intro",
          "n01-summary",
        ),
      ],
      links: [
        { label: "Note 02: the agent ladder", href: "/notes/agent-ladder" },
        { label: "Note 01: harness adapters", href: "/notes/harness-adapters" },
      ],
    },
    {
      name: "LeSearch Mesh",
      anchor: "lesearch",
      what: [
        c(
          "An iPhone and Apple Watch app for people who run coding agents: when an agent stops to ask, you answer from your wrist.",
          "ls-what",
          "ls-status",
        ),
        c(
          "The code is on GitHub, and reports from users become public issues there.",
          "ls-repo",
          "ls-issues",
        ),
      ],
      links: [
        { label: "lesearch.ai", href: "https://lesearch.ai" },
        { label: "Code on GitHub", href: "https://github.com/LeSearch-AI/mesh" },
      ],
    },
    {
      name: "Shrimp farm tech",
      anchor: "shrimp",
      what: [
        c(
          "AquaLekka keeps farm accounts by voice in Telugu, Hindi and English, built around shrimp farms near Narsapur and Bhimavaram in coastal Andhra Pradesh.",
          "aq-what",
          "aq-where",
        ),
        c(
          "Our Telugu speech note, written because we build a voice assistant for Telugu-speaking fish and shrimp farmers, tested six open speech models on 200 FLEURS Telugu clips and 60 synthetic farm sentences.",
          "n03-why",
          "n03-summary",
        ),
      ],
      links: [
        { label: "aqualekka.com", href: "https://aqualekka.com" },
        { label: "Note 03: Telugu speech recognition", href: "/notes/telugu-asr" },
      ],
    },
  ] satisfies Track[],
  community: c(
    "A Discord community run by agents and people is planned. It is not open yet.",
    "discord-plan",
  ),
};

export const meta = {
  work: c(
    "AquaLekka, nl2shell and LeSearch Mesh: work done through CloudAGI today.",
    "work-list",
    "ls-company",
  ),
  join: c(
    "What students and builders would work on with CloudAGI: multi-agent orchestration, LeSearch Mesh and shrimp farm tech.",
    "students-topics",
    "ls-company",
  ),
  contact: c("Start a small, capped pilot with CloudAGI.", "model-pilots"),
};

export const contact = {
  based: c("CloudAGI is based in India.", "company-what"),
  pilot: c("We start with small, capped pilots.", "model-pilots"),
};
