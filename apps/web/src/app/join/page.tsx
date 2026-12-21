import { Todo } from "@/components/todo";
import { join } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Work with us",
  description:
    "For students and builders: multi-agent orchestration, LeSearch Mesh and shrimp farm tech at CloudAGI.",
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
            Send us what you would work on first and why.{" "}
            <Todo>where applications go, and what to include</Todo>
          </li>
        </ol>
      </section>
      <section className="block band" aria-labelledby="community">
        <h2 id="community">Community</h2>
        <p className="prose">{join.community.text}</p>
        <p>
          <Todo>Discord invite link, once the server exists</Todo>
        </p>
      </section>
    </div>
  );
}
