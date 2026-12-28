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
import { useCallback, useEffect, useRef, useState } from "react";

type Mode = "linux" | "practice";
type State = "idle" | "starting" | "running" | "stopped" | "failed";
type Machine = {
  write(data: string): void;
  resize(c: number, r: number): void;
  stop(): Promise<unknown>;
};
type Current = () => boolean;
type Term = { term: Terminal; dispose(): void };

// One load of the stylesheet, shared by every press, so that none draws before it has arrived.
let css: Promise<void> | undefined;

function loadCss() {
  css ??= new Promise<void>((done) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${VM_BASE}/xterm.css`;
    link.onload = () => done();
    link.onerror = () => {
      link.remove();
      css = undefined;
      done();
    };
    document.head.append(link);
  });
  return css;
}

async function loadTerminal() {
  const [{ Terminal }, { FitAddon }] = await Promise.all([
    import("@xterm/xterm"),
    import("@xterm/addon-fit"),
    loadCss(),
  ]);
  return { Terminal, FitAddon };
}

type Lib = Awaited<ReturnType<typeof loadTerminal>>;

function openTerminal(el: HTMLElement, mode: Mode, { Terminal, FitAddon }: Lib): Term {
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

async function bootLinux(
  term: Terminal,
  ended: () => void,
  signal: AbortSignal,
  current: Current,
): Promise<Machine | undefined> {
  // Loaded from our own /lab-vm folder at run time, so the bundler must leave the path alone.
  const sdk: typeof import("unkernel/web") = await import(
    /* webpackIgnore: true */ `${VM_BASE}/web.mjs`
  );
  if (!current()) return;
  const support = await sdk.checkSupport();
  if (!current()) return;
  if (!support.ok) throw new Error(support.problems.join(" "));
  // No `net` option: the machine has no way out of the tab. The signal stops a boot under way.
  const vm = await sdk.createKernel({ worker: true, memoryMiB: MEMORY_MIB, signal });
  if (!current()) {
    await vm.stop();
    return;
  }
  vm.onOutput((bytes) => term.write(bytes));
  vm.exited.then(ended, ended);
  vm.resize(term.cols, term.rows);
  return {
    write: (data) => vm.write(data),
    resize: (cols, rows) => vm.resize(cols, rows),
    stop: () => vm.stop(),
  };
}

async function bootPractice(term: Terminal, current: Current): Promise<Machine | undefined> {
  const { Bash } = await import("just-bash/browser");
  if (!current()) return;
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
  return { write: (data) => void shell.input(data), resize: () => {}, stop: async () => {} };
}

export function Lab() {
  const [state, setState] = useState<State>("idle");
  const [mode, setMode] = useState<Mode>("linux");
  const [why, setWhy] = useState("");
  const screen = useRef<HTMLDivElement>(null);
  const live = useRef<{
    machine?: Machine | undefined;
    term?: Term;
    abort?: AbortController;
    /** Settles when every earlier boot has ended and every earlier machine has stopped. */
    settled: Promise<unknown>;
    run: number;
  }>({ run: 0, settled: Promise.resolve() });

  const startButton = useRef<HTMLButtonElement>(null);

  // A button that becomes disabled drops keyboard focus; hand it back to Start.
  useEffect(() => {
    const at = document.activeElement;
    const lost = !at || at === document.body || at.matches(":disabled");
    if ((state === "stopped" || state === "failed") && lost) {
      startButton.current?.focus();
    }
  }, [state]);

  const shutDown = useCallback(() => {
    const now = live.current;
    now.run++;
    now.abort?.abort();
    if (now.machine) {
      now.settled = Promise.allSettled([now.settled, now.machine.stop()]);
      now.machine = undefined;
    }
  }, []);

  useEffect(
    () => () => {
      shutDown();
      live.current.term?.dispose();
    },
    [shutDown],
  );

  async function boot(el: HTMLElement, wanted: Mode, signal: AbortSignal, current: Current) {
    if (!current()) return;
    const lib = await loadTerminal();
    if (!current()) return;
    live.current.term?.dispose();
    const opened = openTerminal(el, wanted, lib);
    live.current.term = opened;
    const { term } = opened;
    const ended = () => {
      if (current()) setState("stopped");
    };
    const machine =
      wanted === "linux"
        ? await bootLinux(term, ended, signal, current)
        : await bootPractice(term, current);
    if (!machine) return;
    if (!current()) return void (await machine.stop());
    live.current.machine = machine;
    term.onData((data) => live.current.machine?.write(data));
    term.onResize(({ cols, rows }) => machine.resize(cols, rows));
    setState("running");
    term.focus();
  }

  function start(wanted: Mode) {
    const el = screen.current;
    if (!el) return;
    shutDown();
    const run = live.current.run;
    const current = () => live.current.run === run;
    const abort = new AbortController();
    live.current.abort = abort;
    setMode(wanted);
    setWhy("");
    if (wanted === "linux" && !canRunLinux()) {
      setWhy(lab.noSupport.text);
      setState("failed");
      return;
    }
    setState("starting");
    // One after another: a new machine boots only when the old one is gone.
    live.current.settled = live.current.settled
      .then(() => boot(el, wanted, abort.signal, current))
      .catch((error: unknown) => {
        if (!current()) return;
        setWhy(error instanceof Error ? error.message : String(error));
        setState("failed");
      });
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
          {(mode === "linux" ? lab.cannot : lab.cannotPractice).text} {why}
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
      <p>
        <a href="#lab-after">{lab.skip}</a>
      </p>
      <section
        className="lab-screen"
        aria-label={mode === "linux" ? lab.linuxLabel : lab.practiceLabel}
        hidden={state === "idle"}
      >
        <div ref={screen} className="lab-term" />
      </section>
      <div id="lab-after" tabIndex={-1} />
    </div>
  );
}
