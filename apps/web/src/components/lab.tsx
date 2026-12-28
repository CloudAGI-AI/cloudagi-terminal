"use client";

import { lab } from "@/content/site";
import {
  LINUX_COMMANDS,
  MEMORY_MIB,
  PRACTICE_COMMANDS,
  VM_BASE,
  canRunLinux,
  leavesTerminal,
  lineShell,
} from "@/lib/lab";
import type { Terminal } from "@xterm/xterm";
import { useEffect, useRef, useState } from "react";

type Mode = "linux" | "practice";
type State = "idle" | "starting" | "running" | "stopped" | "failed";
type Machine = { write(data: string): void; resize(c: number, r: number): void; stop(): void };
type Term = { term: Terminal; dispose(): void };

async function openTerminal(el: HTMLElement, mode: Mode): Promise<Term> {
  if (!document.getElementById("xterm-css")) {
    const link = document.createElement("link");
    link.id = "xterm-css";
    link.rel = "stylesheet";
    link.href = `${VM_BASE}/xterm.css`;
    const loaded = new Promise((done) => {
      link.onload = done;
      link.onerror = done;
    });
    document.head.append(link);
    await loaded;
  }
  const [{ Terminal }, { FitAddon }] = await Promise.all([
    import("@xterm/xterm"),
    import("@xterm/addon-fit"),
  ]);
  const term = new Terminal({
    screenReaderMode: true,
    convertEol: false,
    fontSize: window.innerWidth < 600 ? 12 : 14,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",
    theme: { background: "#0a211a", foreground: "#dbe8dc", cursor: "#ffc44d" },
  });
  term.attachCustomKeyEventHandler((e) => !leavesTerminal(e));
  const fit = new FitAddon();
  term.loadAddon(fit);
  el.replaceChildren();
  term.open(el);
  // With screenReaderMode on, xterm drops text that arrives without a key press (dictation and some
  // on-screen keyboards), so pass that on ourselves.
  let keyDown = false;
  term.textarea?.addEventListener("keydown", () => {
    keyDown = true;
  });
  term.textarea?.addEventListener("keyup", () => {
    keyDown = false;
  });
  term.textarea?.addEventListener("input", (e) => {
    const { data, inputType } = e as InputEvent;
    if (!keyDown && inputType === "insertText" && data) term.input(data);
  });
  term.textarea?.setAttribute("aria-label", mode === "linux" ? lab.linuxLabel : lab.practiceLabel);
  fit.fit();
  const watch = new ResizeObserver(() => fit.fit());
  watch.observe(el);
  return {
    term,
    dispose() {
      watch.disconnect();
      term.dispose();
    },
  };
}

async function bootLinux(term: Terminal, ended: () => void): Promise<Machine> {
  // Loaded from our own /lab-vm folder at run time, so the bundler must leave the path alone.
  const sdk: typeof import("unkernel/web") = await import(
    /* webpackIgnore: true */ `${VM_BASE}/web.mjs`
  );
  const support = await sdk.checkSupport();
  if (!support.ok) throw new Error(support.problems.join(" "));
  // No `net` option: the machine has no way out of the tab.
  const vm = await sdk.createKernel({ worker: true, memoryMiB: MEMORY_MIB });
  vm.onOutput((bytes) => term.write(bytes));
  vm.exited.then(ended, ended);
  vm.resize(term.cols, term.rows);
  return {
    write: (data) => vm.write(data),
    resize: (cols, rows) => vm.resize(cols, rows),
    stop: () => void vm.stop(),
  };
}

async function bootPractice(term: Terminal): Promise<Machine> {
  const { Bash } = await import("just-bash/browser");
  const bash = new Bash();
  let env: Record<string, string> = {};
  let cwd = "/home/user";
  const shell = lineShell(
    (text) => term.write(text),
    async (line) => {
      const r = await bash.exec(line, { cwd, env });
      env = r.env ?? env;
      cwd = env.PWD ?? cwd;
      return { stdout: r.stdout, stderr: r.stderr, cwd };
    },
    cwd,
  );
  term.write(`${lab.practiceHello.text}\r\n`);
  shell.prompt();
  return { write: (data) => void shell.input(data), resize: () => {}, stop: () => {} };
}

export function Lab() {
  const [state, setState] = useState<State>("idle");
  const [mode, setMode] = useState<Mode>("linux");
  const [why, setWhy] = useState("");
  const screen = useRef<HTMLDivElement>(null);
  const live = useRef<{ machine?: Machine | undefined; term?: Term; run: number }>({ run: 0 });

  const startButton = useRef<HTMLButtonElement>(null);

  // A button that becomes disabled drops keyboard focus; hand it back to Start.
  useEffect(() => {
    const at = document.activeElement;
    const lost = !at || at === document.body || at.matches(":disabled");
    if ((state === "stopped" || state === "failed") && lost) {
      startButton.current?.focus();
    }
  }, [state]);

  function shutDown() {
    live.current.run++;
    live.current.machine?.stop();
    live.current.machine = undefined;
  }

  useEffect(
    () => () => {
      live.current.run++;
      live.current.machine?.stop();
      live.current.term?.dispose();
    },
    [],
  );

  async function start(wanted: Mode) {
    const el = screen.current;
    if (!el) return;
    shutDown();
    const run = live.current.run;
    const current = () => live.current.run === run;
    setMode(wanted);
    setWhy("");
    if (wanted === "linux" && !canRunLinux()) {
      setWhy(lab.noSupport.text);
      setState("failed");
      return;
    }
    setState("starting");
    try {
      live.current.term?.dispose();
      const opened = await openTerminal(el, wanted);
      if (!current()) return opened.dispose();
      live.current.term = opened;
      const { term } = opened;
      const ended = () => {
        if (current()) setState("stopped");
      };
      const machine = wanted === "linux" ? await bootLinux(term, ended) : await bootPractice(term);
      if (!current()) return machine.stop();
      live.current.machine = machine;
      term.onData((data) => live.current.machine?.write(data));
      term.onResize(({ cols, rows }) => machine.resize(cols, rows));
      setState("running");
      term.focus();
    } catch (error) {
      if (!current()) return;
      setWhy(error instanceof Error ? error.message : String(error));
      setState("failed");
    }
  }

  function stop() {
    shutDown();
    setState("stopped");
  }

  function send(command: string) {
    live.current.machine?.write(`${command}\r`);
    // On a touch screen, focus would raise the keyboard over the output.
    if (window.matchMedia("(pointer: fine)").matches) live.current.term?.term.focus();
  }

  const running = state === "running";
  const busy = state === "starting" || running;
  const commands = mode === "linux" ? LINUX_COMMANDS : PRACTICE_COMMANDS;
  const status = {
    idle: lab.status.idle,
    starting: lab.status.starting,
    running: mode === "linux" ? lab.status.linux : lab.status.practice,
    stopped: lab.status.stopped,
    failed: lab.status.failed,
  }[state];

  return (
    <div className="lab">
      <p className="go">
        <button
          ref={startButton}
          type="button"
          className="btn"
          disabled={busy}
          onClick={() => start("linux")}
        >
          Start Linux
        </button>
        <button type="button" className="btn btn-quiet" disabled={!busy} onClick={stop}>
          Stop
        </button>
        <button
          type="button"
          className="btn btn-quiet"
          disabled={state === "idle"}
          onClick={() => start(mode)}
        >
          Reset
        </button>
        <button type="button" className="btn btn-quiet" onClick={() => start("practice")}>
          Practice shell
        </button>
      </p>
      <p className="lab-size">{lab.size.text}</p>
      <output className="lab-status">{status}</output>
      {state === "failed" ? (
        <p className="lab-failed" role="alert">
          {lab.cannot.text} {why}
        </p>
      ) : null}
      <fieldset className="lab-commands" disabled={!running}>
        <legend>One tap commands</legend>
        {commands.map((c) => (
          <button key={c.label} type="button" title={c.run} onClick={() => send(c.run)}>
            {c.label}
          </button>
        ))}
      </fieldset>
      <p className="lab-keys">{lab.keys.text}</p>
      <section
        className="lab-screen"
        aria-label={mode === "linux" ? lab.linuxLabel : lab.practiceLabel}
        hidden={state === "idle"}
      >
        <div ref={screen} className="lab-term" />
      </section>
    </div>
  );
}
