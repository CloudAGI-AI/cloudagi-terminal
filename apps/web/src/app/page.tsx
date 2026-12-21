import { say } from "@/components/say";
import { Todo } from "@/components/todo";
import { home } from "@/content/site";
import Link from "next/link";

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>{home.title.text}</h1>
        <p className="lead">{say(...home.lead)}</p>
        <div className="actions">
          <Link className="btn" href="/contact">
            Start with a small pilot
          </Link>
          <Link className="btn btn-quiet" href="/work">
            See what we have built
          </Link>
        </div>
      </section>

      <section className="block" aria-labelledby="line">
        <h2 id="line">How one unit of work gets done</h2>
        <p className="prose">{home.lineIntro.text}</p>
        <ol className="line">
          {home.steps.map((s) => (
            <li key={s.name} className={s.person ? "step step-person" : "step"}>
              <h3>{s.name}</h3>
              <p className="who">{s.who}</p>
              <p>{s.what.text}</p>
            </li>
          ))}
        </ol>
        <p className="aside">{home.lineSite.text}</p>
      </section>

      <section className="block two" aria-label="Pricing and pilots">
        <div>
          <h2>What you pay for</h2>
          <ul className="terms">
            {home.terms.map((t) => (
              <li key={t.text}>{t.text}</li>
            ))}
          </ul>
          <p>
            <Todo>the outcomes for sale now, and the unit price of each</Todo>
          </p>
        </div>
        <div>
          <h2>How a pilot works</h2>
          <ol className="steps">
            {home.pilot.map((t) => (
              <li key={t.text}>{t.text}</li>
            ))}
          </ol>
          <p>
            <Todo>the pilot cap (rupees and weeks) and how many pilots run at once</Todo>
          </p>
          <p>
            <Link className="btn" href="/contact">
              Start with a small pilot
            </Link>
          </p>
        </div>
      </section>

      <section className="block" aria-labelledby="proof">
        <h2 id="proof">Numbers we have published</h2>
        <p className="prose">{home.proofIntro.text}</p>
        <ul className="figures">
          {home.proof.map((p) => (
            <li key={p.href}>
              <p className="figure">{p.figure.text}</p>
              <h3>
                <Link href={p.href}>{p.title}</Link>
              </h3>
              <p>{p.summary.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="block" aria-labelledby="built">
        <h2 id="built">What we have built</h2>
        <ul className="built">
          {home.built.map((b) => (
            <li key={b.name}>
              <h3>{b.name}</h3>
              <p>{b.line.text}</p>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/work">All three, with links and status</Link>
        </p>
      </section>

      <section className="block band" aria-labelledby="students">
        <h2 id="students">Students and builders</h2>
        <p className="prose">{home.join.text}</p>
        <p>
          <Link className="btn btn-quiet" href="/join">
            See what you would work on
          </Link>
        </p>
      </section>
    </div>
  );
}
