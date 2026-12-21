import { Todo } from "@/components/todo";
import { contact } from "@/content/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a small, capped pilot with CloudAGI.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>Start a pilot</h1>
        <p className="lead">{contact.pilot.text}</p>
      </header>
      <section className="block" aria-labelledby="send">
        <h2 id="send">What to send us</h2>
        <ul className="terms">
          <li>The work you want done, in a few sentences.</li>
          <li>How you would check that one piece of it is finished.</li>
          <li>Roughly how many pieces there are, and by when.</li>
        </ul>
        <p className="contact-route">
          <Todo>contact route (email address or form) for pilots</Todo>
        </p>
      </section>
      <section className="block" aria-labelledby="company">
        <h2 id="company">The company</h2>
        <p className="prose">
          {contact.based.text} <Todo>legal name, city and registered address</Todo>
        </p>
        <p className="prose">
          Students and builders: see <Link href="/join">Work with us</Link>.
        </p>
      </section>
    </div>
  );
}
