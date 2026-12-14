import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { useI18n } from "@/hooks/use-i18n";
import { showDutch } from "@/lib/i18n";
import { resources } from "@/lib/resources";
import { safeExternalHref } from "@/lib/safe-url";

/** resources route - The Resources tab, which lists outside material with the no-affiliation notice. */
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
  const { m, t, language } = useI18n();
  const translationNotice = t("noticeTranslation");
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SiteHeader active="resources" />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-4 sm:p-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold leading-[1.05] sm:text-4xl">
            {t("resourcesTitle")}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">{t("resourcesIntro")}</p>
        </div>

        <ul className="flex flex-col gap-3">
          {resources.map(({ id, url, publisher, host, dutch, ...english }) => {
            const r = { ...english, ...m.resources[id] };
            return (
              <li key={id} className="rounded-lg border bg-card p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-accent">
                  {publisher}
                </p>
                <h2 className="mt-1 font-display text-xl font-extrabold leading-tight">
                  {r.title}
                </h2>
                {dutch && showDutch(language, r.title, dutch) && (
                  <p className="text-sm italic text-muted-foreground" lang="nl">
                    {dutch}
                  </p>
                )}
                <p className="mt-2 text-sm">{r.description}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <a
                    href={safeExternalHref(url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-pop"
                  >
                    {r.action} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">{t("opensNewTab")}</span>
                  </a>
                  <span className="text-xs text-muted-foreground">
                    {r.format}
                    {host ? t("servedBy", { host }) : ""}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>

        <section
          aria-labelledby="third-party"
          className="flex flex-col gap-2 rounded-lg border bg-muted p-3 text-xs leading-relaxed text-muted-foreground"
        >
          <h2 id="third-party" className="font-display text-sm font-extrabold text-foreground">
            {t("noticeTitle")}
          </h2>
          <p>{t("noticeSummary")}</p>
          <details>
            <summary className="cursor-pointer font-semibold text-foreground">
              {t("noticeMore")}
            </summary>
            <div className="mt-2 flex flex-col gap-2">
              <p>{t("notice1")}</p>
              <p>{t("notice2")}</p>
              <p>{t("notice3")}</p>
              {translationNotice && <p>{translationNotice}</p>}
            </div>
          </details>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
