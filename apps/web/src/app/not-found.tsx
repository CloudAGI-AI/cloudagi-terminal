import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page">
      <header className="page-head">
        <h1>This page does not exist</h1>
        <p className="lead">
          The address may be from our old site. Start from the <Link href="/">home page</Link> or
          read the <Link href="/notes">notes</Link>.
        </p>
      </header>
    </div>
  );
}
