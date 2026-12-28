import { join, meta, reach, whatsapp } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work with us",
  description: meta.join.text,
  alternates: { canonical: "/join" },
};

export default function Join() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Work with us</h1>
        <p className="lead">{join.intro.text}</p>
      </header>
      {join.tracks.map((t) => (
        <section key={t.anchor} id={t.anchor} className="product" aria-labelledby={`${t.anchor}-h`}>
          <h2 id={`${t.anchor}-h`}>{t.name}</h2>
          {t.what.map((w) => (
            <p key={w.text} className="prose">
              {w.text}
            </p>
          ))}
          <ul className="links">
            {t.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="block" aria-labelledby="start">
        <h2 id="start">How to start</h2>
        <ol className="steps">
          <li>Pick a track and read its note or product site.</li>
          <li>
            Send us what you would work on first and why. Add one link to something you made, and
            how you know it works.
          </li>
        </ol>
      </section>
      <section className="block band" aria-labelledby="community">
        <h2 id="community">Community</h2>
        <p className="prose">{join.community.text}</p>
        <p className="go">
          <a className="btn" href={whatsapp("Hi CloudAGI, please tell me when the Discord opens.")}>
            Tell me when it opens
          </a>
          <a className="btn btn-quiet" href={`mailto:${reach.email}`}>
            {reach.email}
          </a>
        </p>
      </section>
    </div>
  );
}
