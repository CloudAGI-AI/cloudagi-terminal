import { whatsapp } from "@/content/site";
import { checked, day, licence, thousands, tools } from "@/lib/tools";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free tools for your business",
  description:
    "Open tools for customer service, paperwork, reports, private AI and marketing, explained in plain words.",
  alternates: { canonical: "/resources" },
};

export default function Resources() {
  const groups = [...new Set(tools.map((t) => t.group))];
  return (
    <div className="page">
      <header className="page-head">
        <h1>Free tools worth knowing</h1>
        <p className="lead">
          Open projects that do real office work. We say what each one does, who it suits and what
          its licence means.
        </p>
        <p className="who">
          Stars, licences and dates come from GitHub, checked on {day(checked)}. We have not tested
          every tool, so try it before you depend on it.
        </p>
        <ul className="jump">
          {groups.map((g) => (
            <li key={g}>
              <a href={`#${g.toLowerCase().replaceAll(" ", "-")}`}>{g}</a>
            </li>
          ))}
        </ul>
      </header>
      {groups.map((g) => (
        <section key={g} id={g.toLowerCase().replaceAll(" ", "-")} className="block" aria-label={g}>
          <h2>{g}</h2>
          <ul className="tools">
            {tools
              .filter((t) => t.group === g)
              .map((t) => (
                <li key={t.repo}>
                  <h3>
                    <a href={`https://github.com/${t.repo}`}>{t.name}</a>
                  </h3>
                  <p>{t.what}</p>
                  <dl>
                    <div>
                      <dt>Good for</dt>
                      <dd>{t.good}</dd>
                    </div>
                    <div>
                      <dt>Licence</dt>
                      <dd>{licence(t.license)}</dd>
                    </div>
                    <div>
                      <dt>On GitHub</dt>
                      <dd>
                        {thousands(t.stars)} stars, updated {day(t.updated)}
                      </dd>
                    </div>
                  </dl>
                </li>
              ))}
          </ul>
        </section>
      ))}
      <section className="block">
        <h2>Not sure which one fits?</h2>
        <p className="prose">Tell us the job, and what you use today.</p>
        <p className="go">
          <a
            className="btn"
            href={whatsapp("Hi CloudAGI, I need help choosing a tool. The job is: ")}
          >
            Ask on WhatsApp
          </a>
        </p>
        <p className="who">
          Want new projects every day? We follow{" "}
          <a href="https://githubawesome.com">GitHub Awesome</a>.
        </p>
      </section>
    </div>
  );
}
