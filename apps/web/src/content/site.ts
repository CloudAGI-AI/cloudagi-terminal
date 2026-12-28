/**
 * Every claim on the site, each citing ids in content/facts.md.
 * tests/claims.test.ts fails if an id is missing or a number is not in the cited facts.
 * Plain strings (not Claims) are instructions or labels, not statements of fact.
 */
export type Claim = { readonly text: string; readonly facts: readonly string[] };

const c = (text: string, ...facts: string[]): Claim => ({ text, facts });

export type LinkOut = { label: string; href: string };

export const site = {
  name: "CloudAGI",
  title: c("CloudAGI: AI does the work. You make the call.", "company-what", "how-split"),
  url: "https://cloudagi.ai",
  description: c(
    "CloudAGI is a one-person, AI-native agency in Hyderabad, India. We find the problem, build the AI that fixes it and help you take it to market.",
    "company-what",
    "company-legal",
    "company-method",
  ),
  footer: c("CloudAGI Technologies Private Limited, Hyderabad, India", "company-legal"),
  channels: c(
    "YouTube, Instagram, X, LinkedIn, Reddit and Discord are coming. None is open yet.",
    "company-channels",
  ),
};

export const reach = {
  email: "cloudagi.ai@gmail.com",
  phone: c("+1 878 228 0111", "company-whatsapp"),
};

/** WhatsApp link with the first message already written. */
export const whatsapp = (message: string): string =>
  `https://wa.me/18782280111?text=${encodeURIComponent(message)}`;

export type Job = { says: string; fix: Claim; ask: string; proof?: LinkOut };

export const home = {
  title: ["AI does the work.", "You make the call."],
  lead: c(
    "CloudAGI is a one-person AI agency. Tell us what slows your business down. We find the problem, build the fix and help you launch it.",
    "company-what",
    "company-method",
  ),
  boardNote: c(
    "AquaLekka, our farm accounts app, works this way: nothing is saved until someone checks it and taps Save.",
    "aq-save",
  ),
  jobs: [
    {
      says: "Customers wait too long for a reply.",
      fix: c(
        "An assistant that answers the common questions on WhatsApp or your website, and passes the hard ones to you.",
        "company-tools",
      ),
      ask: "Hi CloudAGI, our customers wait too long for a reply. Can you help?",
    },
    {
      says: "We type in bills by hand.",
      fix: c(
        "Tell it what was bought or paid, and it prepares the entry. Nothing is saved until a person checks it.",
        "aq-save",
      ),
      ask: "Hi CloudAGI, we type in bills by hand. Can you help?",
      proof: { label: "See it in AquaLekka", href: "/work#aqualekka" },
    },
    {
      says: "My team won’t learn another app.",
      fix: c("Then let them talk to it, in Telugu, Hindi or English.", "aq-what"),
      ask: "Hi CloudAGI, my team won't learn another app. Can you help?",
      proof: { label: "How we tested Telugu speech", href: "/notes/telugu-asr" },
    },
    {
      says: "Every report takes someone’s whole day.",
      fix: c(
        "The numbers you ask for again and again, collected for you and ready to read.",
        "company-tools",
      ),
      ask: "Hi CloudAGI, our reports take too long to make. Can you help?",
    },
    {
      says: "We don’t know which AI tool to buy.",
      fix: c(
        "We help find the best tool for the job, and build only what is missing. Some good ones are free.",
        "company-tools",
        "resources-how",
      ),
      ask: "Hi CloudAGI, we don't know which AI tool to buy. Can you help?",
      proof: { label: "Browse free tools", href: "/resources" },
    },
    {
      says: "I have an idea, but no tech team.",
      fix: c("We take it from the problem to a working product, then to market.", "company-method"),
      ask: "Hi CloudAGI, I have a product idea but no tech team. Can you help?",
      proof: { label: "See what we have built", href: "/work" },
    },
  ] satisfies Job[],
  steps: [
    {
      name: "Find the problem",
      what: c(
        "You show us the job. We agree what a good result looks like, and how to test it, before building anything.",
        "company-method",
        "how-judge",
      ),
    },
    {
      name: "Build the fix",
      what: c(
        "We choose the right tools and make what is missing. AI agents do the building, and a model from another company checks their work.",
        "company-tools",
        "how-split",
        "how-review",
      ),
    },
    {
      name: "Take it to market",
      what: c(
        "We help you get it into the hands of your customers or your team. That part is business, not code.",
        "company-method",
      ),
    },
  ],
  built: [
    {
      name: "AquaLekka",
      href: "https://aqualekka.com",
      line: c(
        "Farm accounts for shrimp and fish farmers in India, kept by speaking Telugu, Hindi or English.",
        "aq-what",
      ),
      status: c("Free during the pilot", "aq-status"),
    },
    {
      name: "nl2shell",
      href: "https://nl2shell.com",
      line: c(
        "Say what you want in plain English and get the computer command. The AI model runs on your own machine.",
        "nl-what",
      ),
      status: c("Open source", "nl-open"),
    },
    {
      name: "LeSearch Mesh",
      href: "https://lesearch.ai",
      line: c(
        "When an AI coding agent stops to ask, your watch buzzes and you tap the answer. Made by LeSearch AI, a separate US company.",
        "ls-what",
        "ls-company",
      ),
      status: c("Free beta", "ls-status"),
    },
  ],
  notes: [
    {
      href: "/notes/telugu-asr",
      title: "Which AI understands spoken Telugu best?",
      summary: c(
        "Six open speech models, tested on recorded speech and made-up farm sentences.",
        "n03-summary",
      ),
    },
    {
      href: "/notes/agent-ladder",
      title: "Try the free AI first. Pay only when it fails.",
      summary: c("How we route work, and how two reviews broke our first versions.", "n02-summary"),
    },
    {
      href: "/notes/harness-adapters",
      title: "Can a tiny add-on make a local AI work better?",
      summary: c(
        "We tried a published one on our own tasks. Promising, not proven.",
        "n01-summary",
      ),
    },
  ],
  faq: [
    {
      q: "Is it really one person?",
      a: c(
        "Yes. One founder, with AI agents doing the planning, building and checking. You deal with the founder.",
        "company-today",
        "how-split",
      ),
    },
    {
      q: "Is my business too small, or too big?",
      a: c("We work with small, medium and enterprise business owners.", "company-what"),
    },
    {
      q: "What does it cost?",
      a: c("There is no price list yet. Tell us about the job first.", "company-offers"),
    },
    {
      q: "Can the AI do something without asking?",
      a: c(
        "Not the things that matter most. In our own work, a person says yes before a payment, a release or a delete.",
        "how-person",
      ),
    },
  ],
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
  intro: c("Three products, each started from a real problem.", "work-list", "company-method"),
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
    "A Discord community is planned. It is not open yet. Message us and we will tell you when it opens.",
    "discord-plan",
  ),
};

export const meta = {
  lab: {
    text: "Type into a real Linux machine that runs inside your own browser tab.",
    facts: ["lab-linux"],
  },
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
  contact: c("Message CloudAGI on WhatsApp or by email.", "company-whatsapp", "company-contact"),
  about: c(
    "Arya Teja Rudraraju founded CloudAGI, a one-person, AI-native agency in Hyderabad, India.",
    "founder-name",
    "company-what",
    "company-legal",
  ),
};

export const contact = {
  lead: c("Send one message. You reach the founder.", "company-today"),
  company: c("CloudAGI Technologies Private Limited, Hyderabad, India.", "company-legal"),
};

/** /lab: a Linux machine in the visitor's own tab. Every claim there was tested or is sourced. */
export const lab = {
  intro: {
    text: "Press Start, then type. This is a real Linux machine, and it runs on your own device.",
    facts: ["lab-linux", "lab-local"],
  },
  teaser: {
    text: "For the curious: a real Linux machine that starts inside your browser tab. No login, and nothing to install.",
    facts: ["lab-linux", "lab-local"],
  },
  size: {
    text: "Start downloads about 5.6 MB from this site. Nothing for the machine is downloaded before that.",
    facts: ["lab-download"],
  },
  keys: {
    text: "Tab completes a name. Press Shift and Tab to leave the terminal. To go past it, use the link Skip past the terminal.",
    facts: ["lab-keys"],
  },
  noSupport: {
    text: "This browser lacks a WebAssembly feature called JSPI. We tested Linux in Chrome on a Mac. You can use the practice shell here.",
    facts: ["lab-jspi", "lab-tested"],
  },
  cannot: { text: "The Linux machine could not start.", facts: ["lab-jspi"] },
  cannotPractice: { text: "The practice shell could not start.", facts: ["lab-practice"] },
  skip: "Skip past the terminal",
  practiceHello: {
    text: "Practice shell. This is not Linux. It is a small imitation written in JavaScript.",
    facts: ["lab-practice"],
  },
  linuxLabel: "Linux terminal",
  practiceLabel: "Practice shell terminal",
  status: {
    idle: "Not started.",
    starting: "Starting. The files are downloading.",
    linux: "Linux is running.",
    practice: "The practice shell is running. It is not Linux.",
    stopped: "Stopped. Press Start or Reset for a fresh machine.",
    failed: "Not running.",
  },
  points: [
    {
      text: "The machine runs on your device. No server of ours runs your commands.",
      facts: ["lab-local"],
    },
    { text: "You need no login and no key. This page has no analytics.", facts: ["lab-local"] },
    {
      text: "The network is off inside the machine. It can reach only itself.",
      facts: ["lab-network"],
    },
    {
      text: "Going online from the machine would need a relay server run by someone else, so we leave it off.",
      facts: ["lab-network"],
    },
    {
      text: "Nothing is saved. Reset or reload and you get a fresh machine.",
      facts: ["lab-fresh"],
    },
    {
      text: "It is a small base system with BusyBox tools. It has no package manager or Python.",
      facts: ["lab-tools"],
    },
    {
      text: "The practice shell is for browsers that cannot run Linux. It is not Linux.",
      facts: ["lab-practice"],
    },
  ],
  licences: {
    text: "The Linux kernel 7.3.8 and BusyBox 1.37.0 are under GPL-2.0. They reach you in the unkernel package, which we serve unchanged.",
    facts: ["lab-linux", "lab-tools", "lab-licence"],
  },
  sources: [
    {
      label: "unkernel source for this version",
      href: "https://github.com/pithings/unkernel/tree/8c60aa603a3e57e385b2abc7217702faf9a6cf81",
    },
    {
      label: "Linux source",
      href: "https://git.kernel.org/pub/scm/linux/kernel/git/stable/linux.git/tag/?h=v7.3.8",
    },
    {
      label: "Kernel changes",
      href: "https://github.com/pithings/unkernel/tree/8c60aa603a3e57e385b2abc7217702faf9a6cf81/kernel/patches",
    },
    {
      label: "BusyBox build recipe",
      href: "https://gitlab.alpinelinux.org/alpine/aports/-/tree/b52cea3aa8201f39769a614bd1a3d422eafc8a1c/main/busybox",
    },
    { label: "BusyBox source", href: "https://busybox.net/downloads/busybox-1.37.0.tar.bz2" },
  ],
  texts: [
    { label: "GPL-2.0 licence text", file: "GPL-2.0.txt" },
    { label: "unkernel MIT licence", file: "unkernel-MIT.txt" },
    { label: "Third party notices", file: "unkernel-third-party.txt" },
    { label: "xterm.js MIT licence", file: "xterm-MIT.txt" },
    { label: "just-bash Apache licence", file: "just-bash-Apache-2.0.txt" },
    { label: "Practice shell third party notices", file: "practice-shell-third-party.txt" },
  ],
} as const;

export const founder = {
  name: "Arya Teja Rudraraju",
  title: "You deal with me. Not a sales team.",
  who: c(
    "I’m Arya Teja Rudraraju, the founder. CloudAGI is one person today: me, with AI agents that plan, build and check.",
    "founder-name",
    "company-today",
    "how-split",
  ),
  also: c(
    "I’m an agentic engineer in Hyderabad, India. I also founded LeSearch AI, a separate US company.",
    "founder-name",
    "ls-company",
  ),
  promise: c(
    "In our own work, a person says yes before a payment, a release or a delete. That person is me.",
    "how-person",
    "company-today",
  ),
  photo: "Arya Teja Rudraraju outdoors in a black jacket and sunglasses, with snowy hills behind.",
  links: [
    { label: "GitHub", href: "https://github.com/aryateja2106" },
    { label: "X", href: "https://x.com/r_aryateja" },
    { label: "aryateja.com", href: "https://www.aryateja.com" },
  ] satisfies LinkOut[],
};
