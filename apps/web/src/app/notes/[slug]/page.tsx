import { NOTES, readNote } from "@/lib/notes";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return NOTES.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = NOTES.find((n) => n.slug === slug);
  if (!meta) return {};
  const note = readNote(meta.file);
  return {
    title: note.title,
    description: note.description,
    alternates: { canonical: `/notes/${slug}` },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function NotePage({ params }: Props) {
  const { slug } = await params;
  const i = NOTES.findIndex((n) => n.slug === slug);
  const meta = NOTES[i];
  if (!meta) notFound();
  const note = readNote(meta.file);
  const prev = NOTES[i - 1];
  const next = NOTES[i + 1];
  return (
    <div className="page note-page">
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own published note CSS, read at build time */}
      <style dangerouslySetInnerHTML={{ __html: note.css }} />
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own published note HTML, read at build time */}
      <article className="note" dangerouslySetInnerHTML={{ __html: note.body }} />
      <nav className="note-nav" aria-label="More notes">
        {prev ? <Link href={`/notes/${prev.slug}`}>Previous: note {prev.number}</Link> : <span />}
        <Link href="/notes">All notes</Link>
        {next ? <Link href={`/notes/${next.slug}`}>Next: note {next.number}</Link> : <span />}
      </nav>
    </div>
  );
}
