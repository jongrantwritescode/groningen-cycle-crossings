import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { resources } from "@/lib/resources";

const title = "Resources: more about Dutch bike rules — Fietswijs";
const description =
  "Outside reading about Dutch traffic rules for people on foot and on bikes, with links to the organisations that publish it.";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Resources,
});

function Resources() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader active="resources" />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-4 sm:p-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
            Resources
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            More reading about Dutch traffic rules, made by other people. Each link opens their own
            website in a new tab.
          </p>
        </div>

        <ul className="flex flex-col gap-3">
          {resources.map((r) => (
            <li key={r.url} className="rounded-lg border bg-card p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">
                {r.publisher}
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold leading-tight">{r.title}</h2>
              {r.dutch && <p className="text-sm italic text-muted-foreground">{r.dutch}</p>}
              <p className="mt-2 text-sm">{r.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-pop"
                >
                  {r.action} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <span className="text-xs text-muted-foreground">
                  {r.format}
                  {r.host ? ` · served by the ${r.host} website` : ""}
                </span>
              </div>
            </li>
          ))}
        </ul>

        <section
          aria-labelledby="third-party"
          className="flex flex-col gap-2 rounded-lg border bg-muted p-3 text-xs leading-relaxed text-muted-foreground"
        >
          <h2 id="third-party" className="font-display text-sm font-extrabold text-foreground">
            Third-party materials and no affiliation
          </h2>
          <p>
            Independent project, not affiliated with IWCN, Verkeerswijzer Groningen or the
            University of Twente. Linked materials belong to their owners.
          </p>
          <details>
            <summary className="cursor-pointer font-semibold text-foreground">
              Read the full notice
            </summary>
            <div className="mt-2 flex flex-col gap-2">
              <p>
                Fietswijs is an independent learning project. It is not affiliated with, endorsed
                by, sponsored by or otherwise connected to the University of Twente, Verkeerswijzer
                Groningen, International Welcome Center North (IWCN), or any other organisation or
                person whose material is listed or linked on this page, and none of them has
                reviewed or approved Fietswijs.
              </p>
              <p>
                All linked material, including its text, illustrations, names and logos, is the
                property of its respective owners and may be protected by copyright, trademark and
                other intellectual property rights. Fietswijs does not host, copy or change this
                material; it only links to where it is published. Names of organisations and titles
                of works are used only to identify the source of each item. No licence or other
                right to use any of it is granted or implied.
              </p>
              <p>
                Links are provided for information only. A link does not mean that Fietswijs
                endorses the linked organisation, its views or its services. Fietswijs does not
                control, and accepts no responsibility or liability for, the content, accuracy,
                completeness, availability or security of any linked material or website, or for any
                loss or damage arising from its use. The terms of use and privacy policy of the
                linked website apply when you visit it.
              </p>
            </div>
          </details>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
