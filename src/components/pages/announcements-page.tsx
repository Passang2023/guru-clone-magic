import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import type { Language } from "@/lib/language";

type AnnouncementEntry = {
  href: string;
  title: string;
  date: string;
  preview: string;
};

const ANNOUNCEMENTS: AnnouncementEntry[] = [
  {
    href: "/announcements/end-of-service",
    title: "A Dedication Complete: The Guru App services coming to an end",
    date: "2 January 2027",
    preview:
      "A message from the Guru App team about the completion of the Guru App service and the discontinuation of the app from Nyilo (Winter Solstice).",
  },
];

export function AnnouncementsPage({ lang }: { lang: Language }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="announcements" lang={lang} />

      <main>
        <section className="relative overflow-hidden bg-background pt-32 md:py-20 md:pt-40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Updates
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
                Announcements
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
                News and updates from the Guru App team.
              </p>
            </div>

            <div className="mx-auto max-w-4xl">
              <div className="space-y-4">
                {ANNOUNCEMENTS.map((announcement) => (
                  <a
                    key={announcement.href}
                    href={announcement.href}
                    className="group block rounded-2xl border border-border bg-card px-6 py-6 shadow-sm transition-colors hover:border-accent/40 hover:bg-muted/40 sm:px-8"
                  >
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      {announcement.date}
                    </p>
                    <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-accent md:text-2xl">
                      {announcement.title}
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground md:text-base">
                      {announcement.preview}
                    </p>
                    <span className="mt-5 inline-flex items-center text-sm font-medium text-foreground underline decoration-accent/60 underline-offset-4 transition-colors group-hover:text-accent">
                      Read announcement
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
