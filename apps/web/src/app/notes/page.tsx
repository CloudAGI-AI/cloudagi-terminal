import { readNote } from "@/lib/notes";
import type { Metadata } from "next";

const index = readNote("index.html");

export const metadata: Metadata = {
  title: "Notes",
  description: index.description,
  alternates: { canonical: "/notes" },
};

export default function Notes() {
  return (
    <div className="page note-page">
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own published note CSS, read at build time */}
      <style dangerouslySetInnerHTML={{ __html: index.css }} />
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own published note HTML, read at build time */}
      <article className="note" dangerouslySetInnerHTML={{ __html: index.body }} />
    </div>
  );
}
