import { Lab } from "@/components/lab";
import { lab, meta } from "@/content/site";
import { VM_BASE } from "@/lib/lab";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Linux in your browser",
  description: meta.lab.text,
  alternates: { canonical: "/lab" },
};

export default function LabPage() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>A computer inside your browser</h1>
        <p className="lead">{lab.intro.text}</p>
      </header>
      <Lab />
      <section className="block">
        <h2>What this is</h2>
        <ul className="points">
          {lab.points.map((p) => (
            <li key={p.text}>{p.text}</li>
          ))}
        </ul>
      </section>
      <section className="block">
        <h2>Licences and source</h2>
        <p className="prose">{lab.licences.text}</p>
        <ul className="links">
          {lab.sources.map((s) => (
            <li key={s.href}>
              <a href={s.href}>{s.label}</a>
            </li>
          ))}
          {lab.texts.map((t) => (
            <li key={t.file}>
              <a href={`${VM_BASE}/${t.file}`}>{t.label}</a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
