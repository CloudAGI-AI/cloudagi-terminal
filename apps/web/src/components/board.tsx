"use client";

import { useEffect, useRef } from "react";

/** The home page demo: a supplier bill moves along the line and stops until the visitor decides. */
const SAY = {
  arrive: "A bill arrives on WhatsApp.",
  read: "Agents read every line.",
  check: "A second AI checks it.",
  rules: "Your own rules are applied.",
  wait: "This bill is waiting for you.",
  done: "Saved, because you said yes.",
};

export function Board() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const one = <T extends Element>(s: string, r: ParentNode = el) => r.querySelector(s) as T;
    const panel = one<HTMLElement>(".panel");
    const say = one<HTMLOutputElement>("output");
    const alt = one<HTMLButtonElement>(".alt");
    const decide = one<HTMLButtonElement>(".decide");
    const svgs = [...panel.querySelectorAll("svg")];
    let dead = false;

    const path = (svg: SVGSVGElement, id: string) => one<SVGPathElement>(`[data-p="${id}"]`, svg);
    const lit = (svg: SVGSVGElement, id: string, v: number) => {
      path(svg, id).style.strokeDashoffset = String(1.05 * (1 - v));
    };
    const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, calm ? 0 : ms));
    // Each drawing has its own stops along the middle line, in data-stops.
    const at = (svg: SVGSVGElement, id: string, v: number) => {
      if (id !== "mid") return v;
      const stops = (svg.dataset.stops ?? "0,1").split(",").map(Number);
      const i = Math.min(Math.floor(v), stops.length - 2);
      const a = stops[i] ?? 0;
      return a + ((stops[i + 1] ?? 1) - a) * (v - i);
    };
    const move = (id: string, from: number, to: number, ms: number, also: string[] = []) =>
      new Promise<void>((done) => {
        const t0 = performance.now();
        const step = (now: number) => {
          if (dead) return done();
          const k = calm ? 1 : Math.min(1, (now - t0) / ms);
          const e = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
          for (const svg of svgs) {
            const v = at(svg, id, from + (to - from) * e);
            const p = path(svg, id);
            const pt = p.getPointAtLength(p.getTotalLength() * v);
            one(".tok", svg).setAttribute("transform", `translate(${pt.x} ${pt.y})`);
            for (const i of [id, ...also]) lit(svg, i, v);
          }
          if (k < 1) requestAnimationFrame(step);
          else done();
        };
        requestAnimationFrame(step);
      });

    const stop = () => {
      panel.classList.add("waiting");
      panel.classList.remove("running");
      decide.disabled = false;
      alt.hidden = false;
      alt.textContent = "Send it back";
      say.textContent = SAY.wait;
    };

    const run = async (fromStart: boolean) => {
      panel.classList.remove("waiting", "passed", "saved");
      panel.classList.add("running");
      decide.disabled = true;
      decide.classList.remove("down");
      alt.hidden = true;
      for (const svg of svgs) {
        for (const c of svg.querySelectorAll(".crate")) c.classList.remove("on");
        for (const i of ["b1", "b2", "b3", "mid", "out"]) lit(svg, i, 0);
        if (fromStart) lit(svg, "in", 0);
      }
      if (fromStart) {
        say.textContent = SAY.arrive;
        await move("in", 0, 1, 700);
        await wait(700);
      }
      say.textContent = SAY.read;
      await move("b2", 0, 0.5, 600, ["b1", "b3"]);
      for (const i of [0, 1, 2]) {
        for (const svg of svgs) svg.querySelectorAll(".crate")[i]?.classList.add("on");
        await wait(260);
      }
      await wait(300);
      await move("b2", 0.5, 1, 600, ["b1", "b3"]);
      say.textContent = SAY.check;
      await move("mid", 0, 1, 450);
      await wait(1000);
      say.textContent = SAY.rules;
      await move("mid", 1, 2, 500);
      await wait(600);
      panel.classList.add("passed");
      await wait(400);
      await move("mid", 2, 3, 450);
      if (!dead) stop();
    };

    decide.onclick = async () => {
      decide.disabled = true;
      decide.classList.add("down");
      panel.classList.remove("waiting");
      await move("mid", 3, 4, 350);
      await move("out", 0, 0.68, 600);
      if (dead) return;
      panel.classList.add("saved");
      say.textContent = SAY.done;
      alt.textContent = "Play again";
      alt.hidden = false;
      alt.focus({ preventScroll: true });
    };
    alt.onclick = async () => {
      // The button hides while the bill moves: keep the keyboard here, then offer the decision.
      say.focus({ preventScroll: true });
      await run(alt.textContent !== "Send it back");
      if (!dead && document.activeElement === say) decide.focus({ preventScroll: true });
    };

    let seen: IntersectionObserver | undefined;
    if (calm) {
      for (const svg of svgs) lit(svg, "out", 0);
      stop();
    } else {
      seen = new IntersectionObserver(
        (e) => {
          if (!e[0]?.isIntersecting) return;
          seen?.disconnect();
          run(true);
        },
        { threshold: 0.25 },
      );
      seen.observe(panel);
    }
    return () => {
      dead = true;
      seen?.disconnect();
      decide.onclick = null;
      alt.onclick = null;
    };
  }, []);

  const B1 = "M180 250C240 250 235 170 295 170H500C560 170 555 250 615 250";
  const B3 = "M180 250C240 250 235 330 295 330H500C560 330 555 250 615 250";
  const s1 = "M30 95C48 95 48 45 68 45H146C166 45 166 95 184 95";
  const s3 = "M30 95C48 95 48 145 68 145H146C166 145 166 95 184 95";
  const track = (id: string, d: string) => (
    <g key={id}>
      <path className="trk" d={d} />
      <path className="lit" data-p={id} pathLength={1} d={d} />
    </g>
  );

  return (
    <section className="board" aria-label="Demo: a supplier bill waits for your yes" ref={root}>
      <div className="wrap say">
        <div>
          <p className="tag">Example: a supplier bill</p>
          <output tabIndex={-1}>{SAY.wait}</output>
        </div>
        <button type="button" className="btn btn-quiet alt">
          Send it back
        </button>
      </div>
      <div className="panel passed">
        <svg
          className="wide"
          viewBox="0 16 1440 400"
          aria-hidden="true"
          data-stops="0,.2,.55,.77,1"
        >
          <path
            className="back"
            d="M1130 366C1130 392 1112 402 1080 402H440C408 402 395 388 395 364"
          />
          {track("in", "M0 250H180")}
          {track("b1", B1)}
          {track("b2", "M180 250H615")}
          {track("b3", B3)}
          {track("mid", "M615 250H1130")}
          {track("out", "M1130 250H1440")}
          <path className="vend" d="M720 0V214" />
          <circle className="st" cx="180" cy="250" r="30" />
          <circle className="st v" cx="720" cy="250" r="34" />
          <rect className="crate" x="369" y="144" width="52" height="52" rx="6" />
          <rect className="crate" x="369" y="224" width="52" height="52" rx="6" />
          <rect className="crate" x="369" y="304" width="52" height="52" rx="6" />
          <rect className="gate a" x="948" y="150" width="24" height="74" rx="4" />
          <rect className="gate b" x="948" y="276" width="24" height="74" rx="4" />
          <rect
            className="tok"
            x="-17"
            y="-17"
            width="34"
            height="34"
            rx="6"
            transform="translate(1012 250)"
          />
          <rect className="slot" x="1290" y="190" width="104" height="120" rx="8" />
          <path className="tick" d="M1314 252L1334 274L1372 226" />
          <text className="sb" x="1290" y="340">
            Saved bills
          </text>
          <text className="nm" x="64" y="54">
            Arrive
          </text>
          <text className="sb" x="64" y="82">
            A supplier bill
          </text>
          <text className="sb" x="64" y="104">
            comes on WhatsApp
          </text>
          <text className="nm" x="295" y="54">
            Read
          </text>
          <text className="sb" x="295" y="82">
            Agents pull out the
          </text>
          <text className="sb" x="295" y="104">
            items and the total
          </text>
          <text className="nm" x="748" y="54">
            Check
          </text>
          <text className="sb" x="748" y="82">
            A second AI
          </text>
          <text className="sb" x="748" y="104">
            looks again
          </text>
          <text className="nm" x="900" y="54">
            Rules
          </text>
          <text className="sb" x="900" y="82">
            Your limits
          </text>
          <text className="sb" x="900" y="104">
            are applied
          </text>
          <text className="nm" x="1058" y="54">
            You
          </text>
          <text className="sb" x="1058" y="82">
            Say yes, or
          </text>
          <text className="sb" x="1058" y="104">
            send it back
          </text>
        </svg>
        <svg
          className="small"
          viewBox="0 0 390 196"
          aria-hidden="true"
          data-stops="0,.19,.47,.61,1"
        >
          {track("in", "M0 95H30")}
          {track("b1", s1)}
          {track("b2", "M30 95H184")}
          {track("b3", s3)}
          {track("mid", "M184 95H318")}
          {track("out", "M318 95H390")}
          <path className="vend" d="M209 0V76" />
          <circle className="st" cx="30" cy="95" r="13" />
          <circle className="st v" cx="209" cy="95" r="16" />
          <rect className="crate" x="94" y="32" width="26" height="26" rx="4" />
          <rect className="crate" x="94" y="82" width="26" height="26" rx="4" />
          <rect className="crate" x="94" y="132" width="26" height="26" rx="4" />
          <rect className="gate a" x="241" y="48" width="12" height="34" rx="3" />
          <rect className="gate b" x="241" y="108" width="12" height="34" rx="3" />
          <rect
            className="tok"
            x="-9"
            y="-9"
            width="18"
            height="18"
            rx="4"
            transform="translate(266 95)"
          />
          <text className="nm" x="14" y="188">
            Arrive
          </text>
          <text className="nm" x="93" y="188">
            Read
          </text>
          <text className="nm" x="190" y="188">
            Check
          </text>
          <text className="nm" x="241" y="188">
            Rules
          </text>
          <text className="nm" x="308" y="188">
            You
          </text>
        </svg>
        <button type="button" className="decide" aria-label="Approve this bill">
          <span>Approve</span>
        </button>
      </div>
    </section>
  );
}
