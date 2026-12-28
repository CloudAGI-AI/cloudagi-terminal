import { contact, meta, reach, whatsapp } from "@/content/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: meta.contact.text,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Tell us about the job</h1>
        <p className="lead">{contact.lead.text}</p>
        <p className="go">
          <a className="btn" href={whatsapp("Hi CloudAGI, here is what slows my business down: ")}>
            WhatsApp {reach.phone.text}
          </a>
          <a className="btn btn-quiet" href={`mailto:${reach.email}`}>
            {reach.email}
          </a>
        </p>
      </header>
      <section className="block" aria-labelledby="send">
        <h2 id="send">Three lines are enough</h2>
        <ol className="steps">
          <li>What takes too long, or goes wrong too often?</li>
          <li>Who does it today, and with which tools?</li>
          <li>What would a good result look like?</li>
        </ol>
      </section>
      <section className="block" aria-labelledby="company">
        <h2 id="company">The company</h2>
        <p className="prose">{contact.company.text}</p>
        <p className="prose">
          Student or builder? See <Link href="/join">Work with us</Link>.
        </p>
      </section>
    </div>
  );
}
