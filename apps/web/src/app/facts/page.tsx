import { loadFacts } from "@/lib/facts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Facts behind this site",
  description: "Every claim on cloudagi.ai cites one of these lines, with its source.",
  alternates: { canonical: "/facts" },
};

function Source({ value }: { value: string }) {
  if (value.startsWith("https://")) return <a href={value}>{value.replace("https://", "")}</a>;
  return <span>{value}</span>;
}

export default function Facts() {
  const { intro, sources, facts } = loadFacts();
  const sections = [...new Set(facts.map((f) => f.section))];
  return (
    <div className="page">
      <header className="page-head">
        <h1>Facts behind this site</h1>
        {intro.map((p) => (
          <p key={p} className="lead">
            {p}
          </p>
        ))}
      </header>
      <section className="block" aria-labelledby="sources">
        <h2 id="sources">Sources</h2>
        <dl className="facts">
          {sources.map((s) => (
            <div key={s.key}>
              <dt>{s.key}</dt>
              <dd>{s.text}</dd>
            </div>
          ))}
        </dl>
      </section>
      {sections.map((sec) => (
        <section key={sec} className="block" aria-label={sec}>
          <h2>{sec}</h2>
          <dl className="facts">
            {facts
              .filter((f) => f.section === sec)
              .map((f) => (
                <div key={f.id} id={f.id}>
                  <dt>{f.id}</dt>
                  <dd>
                    {f.text}
                    <span className="src">
                      Source: <Source value={f.source} />
                    </span>
                  </dd>
                </div>
              ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
