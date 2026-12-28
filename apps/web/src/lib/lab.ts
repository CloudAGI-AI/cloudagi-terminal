// The rules of /lab that can be tested without a browser. The page itself is components/lab.tsx.

/** Must equal the unkernel version in package.json: it names the folder the files are served from. */
export const VM_VERSION = "0.3.0-261211-8c60aa6";
export const VM_BASE = `/lab-vm/${VM_VERSION}`;
/** Guest memory. Small enough for a phone; the shell and its tools need only a few MiB. */
export const MEMORY_MIB = 256;

/** unkernel switches tasks with WebAssembly JSPI. Without it, offer the practice shell. */
export function canRunLinux(scope: { WebAssembly?: object } = globalThis): boolean {
  return (
    typeof (scope.WebAssembly as { Suspending?: unknown } | undefined)?.Suspending === "function"
  );
}

export type Command = { label: string; run: string };

/** One tap each, offline, on the busybox tools built into the kernel file. */
export const LINUX_COMMANDS: readonly Command[] = [
  { label: "See the kernel", run: "uname -a" },
  { label: "List files", run: "ls -la /" },
  {
    label: "Write and run a script",
    run: "echo 'for n in 1 2 3; do echo hello $n; done' > /tmp/hi.sh; sh /tmp/hi.sh",
  },
  { label: "System monitor", run: "top -d 1 -n 4" },
  { label: "Memory and uptime", run: "free -m; uptime" },
  { label: "Boot log", run: "dmesg | head -n 20" },
];

export const PRACTICE_COMMANDS: readonly Command[] = [
  { label: "What can I type?", run: "help" },
  { label: "List files", run: "ls -la /" },
  {
    label: "Write and run a script",
    run: "echo 'for n in 1 2 3; do echo hello $n; done' > /tmp/hi.sh; sh /tmp/hi.sh",
  },
  { label: "Count words", run: "echo one two three | wc -w" },
];

/** Shift+Tab leaves the terminal. Tab itself stays with the shell for completion. */
export function leavesTerminal(e: { key: string; shiftKey: boolean }): boolean {
  return e.key === "Tab" && e.shiftKey;
}

export type Ran = { stdout: string; stderr: string; cwd?: string };

/** A small line editor for the practice shell, which runs whole lines rather than a tty. */
export function lineShell(
  write: (text: string) => void,
  run: (line: string) => Promise<Ran>,
  cwd = "/home/user",
) {
  let line = "";
  let at = cwd;
  let queue = Promise.resolve();
  const prompt = () => write(`practice ${at} $ `);
  const crlf = (s: string) => s.replace(/\r?\n/g, "\r\n");

  async function enter(command: string) {
    if (command.trim()) {
      try {
        const r = await run(command);
        at = r.cwd ?? at;
        write(crlf(r.stdout + r.stderr));
      } catch (error) {
        write(crlf(`${error instanceof Error ? error.message : String(error)}\n`));
      }
    }
    prompt();
  }

  function key(ch: string) {
    if (ch === "\r") {
      const command = line;
      line = "";
      write("\r\n");
      return enter(command);
    }
    if (ch === "\x7f") {
      if (line) {
        line = line.slice(0, -1);
        write("\b \b");
      }
    } else if (ch === "\x03") {
      line = "";
      write("^C\r\n");
      prompt();
    } else if (ch >= " ") {
      line += ch;
      write(ch);
    }
  }

  return {
    prompt,
    /** Feed what the terminal sends. Arrow keys and other escape sequences are ignored. */
    input(data: string) {
      // biome-ignore lint/suspicious/noControlCharactersInRegex: the escape character is what we match
      for (const ch of data.replace(/\x1b(\[[0-9;]*[~A-Za-z]|O.)?/g, "")) {
        queue = queue.then(() => key(ch));
      }
      return queue;
    },
  };
}
