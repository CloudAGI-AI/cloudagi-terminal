import { work } from "@/content/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Work",
  description: "AquaLekka, nl2shell and LeSearch Mesh: work done through CloudAGI today.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Work</h1>
        <p className="lead">{work.intro.text}</p>
      </header>
      {work.products.map((p) => (
        <section key={p.anchor} id={p.anchor} className="product" aria-labelledby={`${p.anchor}-h`}>
          <h2 id={`${p.anchor}-h`}>{p.name}</h2>
          <p className="product-line">{p.line.text}</p>
          {"by" in p && p.by ? <p className="who">{p.by.text}</p> : null}
          <ul className="points">
            {p.points.map((pt) => (
              <li key={pt.text}>{pt.text}</li>
            ))}
          </ul>
          <p className="status">{p.status.text}</p>
          <ul className="links">
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="block band">
        <h2>Research notes</h2>
        <p className="prose">
          We publish our measurements as notes, with the exact numbers and what broke.
        </p>
        <p>
          <Link href="/notes">Read the notes</Link>
        </p>
      </section>
    </div>
  );
}
