import { FounderLinks, FounderPhoto } from "@/components/founder";
import { contact, founder, home, meta, whatsapp } from "@/content/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: meta.about.text,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div className="page">
      <header className="page-head about-head">
        <div>
          <h1>{founder.title}</h1>
          <p className="lead">{founder.who.text}</p>
          <p className="lead">{founder.also.text}</p>
          <FounderLinks />
          <p className="go">
            <a className="btn" href={whatsapp("Hi Arya, here is what slows my business down: ")}>
              Message me on WhatsApp
            </a>
          </p>
        </div>
        <FounderPhoto />
      </header>
      <section className="block" aria-labelledby="work-h">
        <h2 id="work-h">How a job goes</h2>
        <ol className="steps">
          {home.steps.map((s) => (
            <li key={s.name}>
              <strong>{s.name}.</strong> {s.what.text}
            </li>
          ))}
        </ol>
        <p className="prose">{founder.promise.text}</p>
      </section>
      <section className="block" aria-labelledby="company">
        <h2 id="company">The company</h2>
        <p className="prose">{contact.company.text}</p>
      </section>
    </div>
  );
}
