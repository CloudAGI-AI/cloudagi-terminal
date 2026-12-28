import { Board } from "@/components/board";
import { FounderPhoto } from "@/components/founder";
import { founder, home, lab, reach, whatsapp } from "@/content/site";
import { homePage } from "@/lib/about";
import { tools } from "@/lib/tools";
import Link from "next/link";

const PICKS = ["n8n", "Paperless-ngx", "Chatwoot", "Metabase"];

export default function Home() {
  const picks = tools.filter((t) => PICKS.includes(t.name));
  return (
    <>
      <section className="top">
        <div className="wrap">
          <h1>
            {home.title.map((t) => (
              <span key={t}>{t} </span>
            ))}
          </h1>
          <p>{home.lead.text}</p>
          <div className="go">
            <a
              className="btn"
              href={whatsapp("Hi CloudAGI, here is what slows my business down: ")}
            >
              Tell us on WhatsApp
            </a>
            <Link className="btn btn-quiet" href="/work">
              See our work
            </Link>
          </div>
        </div>
      </section>
      <Board />

      <section className="sec" id="help" aria-labelledby="help-h">
        <div className="wrap">
          <h2 id="help-h">What slows you down?</h2>
          <p className="intro">
            Pick the one that sounds like your week. It opens WhatsApp with the message already
            written.
          </p>
          <ul className="jobs">
            {home.jobs.map((j) => (
              <li key={j.says}>
                <h3>“{j.says}”</h3>
                <div>
                  <p>{j.fix.text}</p>
                  <p className="job-links">
                    <a href={whatsapp(j.ask)}>
                      Ask about this<span className="sr"> on WhatsApp: {j.says}</span>
                    </a>
                    {"proof" in j && j.proof ? (
                      <Link href={j.proof.href}>{j.proof.label}</Link>
                    ) : null}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec light" aria-labelledby="how-h">
        <div className="wrap">
          <h2 id="how-h">Business first. Then the AI.</h2>
          <ol className="three">
            {home.steps.map((s) => (
              <li key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.what.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec dark" aria-labelledby="who-h">
        <div className="wrap split founder-row">
          <FounderPhoto />
          <div>
            <h2 id="who-h">{founder.title}</h2>
            <p className="intro">{founder.who.text}</p>
            <Link className="btn" href="/about">
              More about Arya
            </Link>
          </div>
        </div>
      </section>

      <section className="sec lines" aria-labelledby="built-h">
        <div className="wrap">
          <h2 id="built-h">We build our own, too</h2>
          {home.built.map((b, i) => (
            <div key={b.name} className={`ln ln-${i}`}>
              <h3>
                <a href={b.href}>{b.name}</a>
              </h3>
              <p>{b.line.text}</p>
              <p className="state">{b.status.text}</p>
            </div>
          ))}
          <p className="after">{home.boardNote.text}</p>
        </div>
      </section>

      <section className="sec dark" aria-labelledby="free-h">
        <div className="wrap split">
          <div>
            <h2 id="free-h">Free tools worth knowing</h2>
            <p className="intro">
              You may not need us at all. These open projects already do a lot of everyday work.
            </p>
            <Link className="btn" href="/resources">
              See the full list
            </Link>
          </div>
          <ul className="picks">
            {picks.map((t) => (
              <li key={t.repo}>
                <a href={`https://github.com/${t.repo}`}>{t.name}</a>
                <span>{t.what}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="lab-h">
        <div className="wrap split">
          <div>
            <h2 id="lab-h">Like computers? Here’s one.</h2>
            <p className="intro">{lab.teaser.text}</p>
            {/* A plain link: the page needs its own security headers, which only a full load brings. */}
            <a className="btn" href="/lab">
              Start the machine
            </a>
          </div>
          <pre className="shot" aria-hidden="true">
            <b>base ~ #</b> uname{"\n"}Linux{"\n"}
            <b>base ~ #</b> echo hello{"\n"}hello{"\n"}
            <b>base ~ #</b> <i />
          </pre>
        </div>
      </section>

      <section className="sec light" aria-labelledby="notes-h">
        <div className="wrap">
          <h2 id="notes-h">We test things, then write it down</h2>
          <ul className="three reads">
            {home.notes.map((n) => (
              <li key={n.href}>
                <h3>
                  <Link href={n.href}>{n.title}</Link>
                </h3>
                <p>{n.summary.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec" aria-labelledby="faq-h">
        <div className="wrap split">
          <h2 id="faq-h">Fair questions</h2>
          <div className="faq">
            {home.faq.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a.text}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec ask" aria-labelledby="ask-h">
        <div className="wrap">
          <h2 id="ask-h">Tell us one thing that slows you down</h2>
          <div className="go">
            <a
              className="btn"
              href={whatsapp("Hi CloudAGI, here is what slows my business down: ")}
            >
              WhatsApp {reach.phone.text}
            </a>
            <a className="btn btn-quiet" href={`mailto:${reach.email}`}>
              {reach.email}
            </a>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: our own fixed page facts
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePage) }}
      />
    </>
  );
}
