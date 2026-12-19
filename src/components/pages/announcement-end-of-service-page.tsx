import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import type { Language } from "@/lib/language";

export function AnnouncementEndOfServicePage({ lang }: { lang: Language }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="announcements" lang={lang} />

      <main>
        <section className="relative overflow-hidden bg-background pt-32 md:py-20 md:pt-40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-3xl">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Announcement
              </p>
              <h1 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
                A Dedication Complete: The Guru App services coming to an end
              </h1>

              <div className="mt-10 space-y-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                <p>Dear Community,</p>

                <p>
                  Guru App began as a collective effort: many hearts, in many places, coming
                  together to dedicate their mantra recitation to World Peace. Every mantra
                  counted, every practice shared, and every moment of devotion offered through the
                  app carried that same wish for peace and wellbeing for all beings.
                </p>

                <p>
                  After careful reflection, we have decided that this chapter is reaching its
                  natural completion. Guru App will be discontinued from Nyilo (Winter Solstice),
                  2nd January 2027. From that day, the app will no longer be functional.
                </p>

                <p>
                  As with all things, what has arisen now comes to rest. The merit of the
                  recitations offered here does not end with the app. May it continue to ripen, and
                  may it benefit all sentient beings.
                </p>

                <p>
                  It has been a true privilege to walk this path with you. We offer our heartfelt
                  thanks to all the devotees, contributors, partners and well-wishers who gave their
                  time, trust and practice. We hope the app has brought you moments of peace and
                  inspiration, and that these stay with you in your own practice.
                </p>

                <p>
                  If you have any questions, or would simply like to reach out, please write to us
                  at{" "}
                  <a
                    href="mailto:lotusstudio@bofili.nl"
                    className="font-medium text-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
                  >
                    lotusstudio@bofili.nl
                  </a>
                  .
                </p>

                <p>With gratitude and warm wishes for a peaceful and prosperous Nyilo.</p>

                <div className="pt-2">
                  <p className="font-medium text-foreground">The Guru App Team</p>
                  <p>Lotus Studio Private Limited</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
