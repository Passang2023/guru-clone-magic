import SectionHeader from "@/components/ui/header";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import { useTranslation } from "@/lib/i18n";
import type { Language } from "@/lib/language";

export function AboutPage({ lang }: { lang: Language }) {
  const { t, dz } = useTranslation(lang);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="about" lang={lang} />

      <main>
        <section className="relative overflow-hidden bg-background pt-32 md:py-20 md:pt-40">
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeader
              tagline={t("About Us")}
              title={t("Vision & Purpose\nAn offering of unity")}
              maxWidthClassName={dz("max-w-3xl md:max-w-4xl lg:max-w-5xl")}
            />

            <div className="relative mx-auto max-w-3xl md:max-w-4xl lg:max-w-5xl">
              <div className="grid md:grid-cols-2">
                <div className="relative z-20 mx-auto flex min-h-[110px] w-full max-w-xs flex-col items-center justify-center rounded-2xl bg-accent px-6 py-6 text-center text-white shadow-md md:ml-auto md:mr-0 md:min-h-[125px] md:rounded-br-none md:rounded-tr-none">
                  <span aria-hidden="true" className="mb-3 text-2xl leading-none md:text-3xl">
                    ◉
                  </span>

                  <p className={dz("text-sm font-semibold md:text-base")}>{t("Vision")}</p>
                </div>

                <div className="relative z-10 -mt-[55px] rounded-2xl bg-white px-6 pb-8 pt-20 shadow-sm sm:px-8 md:col-start-1 md:row-start-2 md:-mt-[62px] md:rounded-br-none md:rounded-tr-none md:border-r md:border-border md:px-12 md:pb-10 md:pr-10 md:pt-24">
                  <div className="mb-3 flex items-center gap-2">
                    <p
                      className={dz(
                        "max-w-md text-xs leading-relaxed text-muted-foreground md:text-sm",
                      )}
                    >
                      {t(
                        "The Guru App is a sacred digital initiative designed to unite individuals and communities in a shared spiritual mission. The collective recitation of 7 billion Vajra Guru mantras.",
                      )}
                    </p>
                  </div>

                  <p
                    className={dz(
                      "max-w-md text-xs leading-relaxed text-muted-foreground md:text-sm",
                    )}
                  >
                    {t(
                      "Our Vision is to blend ancient tradition with modern technology, offering a mindful way for people of all backgrounds to contribute to a collective act of devotion wherever they are in the world.",
                    )}
                  </p>
                </div>

                <div className="relative z-20 mx-auto mt-6 flex min-h-[110px] w-full max-w-xs flex-col items-center justify-center rounded-2xl bg-accent px-6 py-6 text-center text-white shadow-md md:col-start-2 md:row-start-1 md:ml-0 md:mr-auto md:mt-0 md:min-h-[125px] md:rounded-bl-none md:rounded-tl-none">
                  <span aria-hidden="true" className="mb-3 text-2xl leading-none md:text-3xl">
                    ✥
                  </span>

                  <p className={dz("text-sm font-semibold md:text-base")}>{t("Key Purpose")}</p>
                </div>

                <div className="relative z-10 -mt-[55px] rounded-2xl bg-white px-6 pb-8 pt-20 shadow-sm sm:px-8 md:col-start-2 md:row-start-2 md:-mt-[62px] md:rounded-bl-none md:rounded-tl-none md:px-12 md:pb-10 md:pl-10 md:pt-24">
                  <div className="mb-3 flex items-center gap-2">
                    <p
                      className={dz(
                        "max-w-md text-xs leading-relaxed text-muted-foreground md:text-sm",
                      )}
                    >
                      {t(
                        "The Guru App came from the wish to offer a meaningful and lasting gift to the world.",
                      )}
                    </p>
                  </div>
                  <ul className="max-w-md space-y-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                    {[
                      "Unite the compassion for all sentient beings into a shared experience",
                      "Record and reflect on your personal contributions",
                      "See the collective count grow inspiring unity and devotion",
                      "Pre-register now to be the part of the launch and receive early access",
                    ].map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span className={dz("leading-relaxed")}>{t(item)}</span>
                      </li>
                    ))}
                  </ul>

                  <p
                    className={dz(
                      "max-w-md text-xs leading-relaxed text-muted-foreground md:text-sm",
                    )}
                  >
                    {t(
                      "Whether you're a beginner or a lifelong practitioner, it offers a simple, sacred way to connect with the spiritual community and contribute to a shared mission",
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-12 md:py-16">
          <div className="mx-auto max-w-[1200px] px-4">
            <SectionHeader
              title={t("Your Spiritual Offering Through the Guru App")}
              description={t("Guru App Your Spiritual companion")}
              maxWidthClassName={dz("max-w-3xl")}
            />

            <div className="aspect-video overflow-hidden rounded-3xl shadow-lg">
              <iframe
                className="h-full w-full"
                src=" https://www.youtube.com/embed/RmJKosuoukM"
                title={t("Guru App Video")}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
