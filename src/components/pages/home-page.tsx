import { useEffect, useState } from "react";
import herosection from "@/assets/herosection.png";
import malaHand from "@/assets/mala-hand.jpg";
import oldman from "@/assets/oldman.jpg";
import guruappuser from "@/assets/guruappuserlogin.webp";
import mala from "@/assets/mala.png";
import beads from "@/assets/beads.png";
import vajra from "@/assets/vajra.png";
import nfc from "@/assets/nfc.mp4";
import { ExperienceScrollController } from "@/components/ui/scroll";
import { ExperienceCards } from "@/components/ui/experience-cards";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import { useTranslation } from "@/lib/i18n";
import type { Language } from "@/lib/language";

export function HomePage({ lang }: { lang: Language }) {
  const { t, dz } = useTranslation(lang);
  const [activeCard, setActiveCard] = useState(0);

  useEffect(() => {
    const section = document.getElementById("experience");
    if (!section) return;

    const handleCardChange = (event: Event) => {
      setActiveCard((event as CustomEvent<number>).detail);
    };

    section.addEventListener("experience-card-change", handleCardChange);
    return () => {
      section.removeEventListener("experience-card-change", handleCardChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="home" lang={lang} />

      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img
          src={herosection}
          alt={t("Golden Guru Rinpoche statue with stupas and devotees")}
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 md:px-10 md:pb-24">
          <h1
            className={dz(
              "text-5xl font-bold tracking-tight text-white drop-shadow-lg md:text-8xl",
            )}
          >
            {t("Thabshay")}
          </h1>

          <p className={dz("mt-4 max-w-xl text-lg text-white drop-shadow md:text-xl")}>
            {t("Your offering today determines your Thabshay tomorrow.")}
          </p>
        </div>
      </section>

      <section aria-label="Announcement" className="border-y border-border/60 bg-background">
        <div className="mx-auto max-w-7xl px-6 py-6 md:px-10 md:py-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="max-w-3xl">
              <p className={dz("text-xs font-semibold uppercase tracking-[0.25em] text-accent")}>
                {t("Announcement")}
              </p>
              <h2 className={dz("mt-2 text-lg font-semibold tracking-tight text-foreground md:text-xl")}>
                {t("A Note to Our Community")}
              </h2>
              <p className={dz("mt-2 text-sm leading-relaxed text-muted-foreground md:text-base")}>
                {t(
                  "Guru App services will come to an end on 2 January 2027. We invite you to read our announcement.",
                )}
              </p>
            </div>

            <a
              href="/announcements/end-of-service"
              className={dz(
                "inline-flex shrink-0 items-center self-start text-sm font-medium text-foreground underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:self-center",
              )}
            >
              {t("Read Full Announcement →")}
            </a>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden pt-16 pb-24 md:py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-16 max-w-2xl text-center md:mb-20">
            <p className={dz("mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent")}>
              {t("A Practice Made Simple")}
            </p>

            <h2 className={dz("mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl")}>
              {t("Your practice.")}
              <span className="italic text-accent"> {t("Your offering.")}</span>
            </h2>

            <p className={dz("mt-5 text-sm leading-relaxed text-muted-foreground md:text-base")}>
              {t(
                "A simple and meaningful way to keep your practice connected, consistent, and part of something greater.",
              )}
            </p>
          </div>

          <div className="grid items-center gap-10 md:grid-cols-[1fr_1.2fr_1fr] md:gap-12">
            <div className="flex flex-col gap-10">
              <div className="group text-left md:text-right">
                <div className="flex items-start gap-4 md:flex-row-reverse">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    01
                  </div>

                  <div>
                    <h3 className={dz("text-xl font-semibold")}>{t("Track Your Practice")}</h3>

                    <p className={dz("mt-2 text-sm leading-relaxed text-muted-foreground")}>
                      {t(
                        "Keep track of every recitation and watch your practice grow one count at a time.",
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="group text-left md:text-right">
                <div className="flex items-start gap-4 md:flex-row-reverse">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    02
                  </div>

                  <div>
                    <h3 className={dz("text-xl font-semibold")}>{t("Offer Your Merit")}</h3>

                    <p className={dz("mt-2 text-sm leading-relaxed text-muted-foreground")}>
                      {t(
                        "Your individual practice becomes part of a collective offering for the benefit of all.",
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="absolute -inset-6 rounded-full border border-accent/10 md:-inset-10" />
              <div className="absolute -inset-12 rounded-full border border-accent/5 md:-inset-16" />

              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[var(--shadow-soft)]">
                <img
                  src={malaHand}
                  alt={t("Hand holding mala beads")}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  width={1024}
                  height={1024}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>

            <div className="flex flex-col gap-10">
              <div className="group text-left">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    03
                  </div>

                  <div>
                    <h3 className={dz("text-xl font-semibold")}>{t("Recite With Ease")}</h3>

                    <p className={dz("mt-2 text-sm leading-relaxed text-muted-foreground")}>
                      {t(
                        "Use digital counting, NFC, or voice recognition to make your practice effortless.",
                      )}
                    </p>
                  </div>
                </div>
              </div>

              <div className="group text-left">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    04
                  </div>

                  <div>
                    <h3 className={dz("text-xl font-semibold")}>{t("Practice Together")}</h3>

                    <p className={dz("mt-2 text-sm leading-relaxed text-muted-foreground")}>
                      {t(
                        "Connect your personal devotion with a shared journey of compassion and unity.",
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="relative bg-background text-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:gap-8 md:px-10 lg:grid-cols-5">
          <div className="flex flex-col justify-center py-16 lg:col-span-3 lg:sticky lg:top-0 lg:h-screen">
            <p className={dz("mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent")}>
              {t("User Experience")}
            </p>

            <h2
              className={dz(
                "text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl",
              )}
            >
              {t("Quality, Simplicity, and Comfort")}
            </h2>

            <p className={dz("mt-2 text-sm leading-relaxed text-muted-foreground pt-8")}>
              {t(
                "Discover a thoughtful digital experience designed to bring your spiritual practice into everyday life. Explore mantras, count recitations, and build a consistent practice wherever you are.",
              )}
            </p>
          </div>

          <ExperienceCards lang={lang} activeCard={activeCard} onCardChange={setActiveCard} />
        </div>

        <ExperienceScrollController />
      </section>

      <section className="relative overflow-hidden pt-16 pb-24 md:py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
            <h2
              className={dz(
                "text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl",
              )}
            >
              {t("One purpose. One practice.")}
              <br /> {t("A timeless act of unity.")}
            </h2>

            <p className={dz("mt-5 text-sm leading-relaxed text-muted-foreground")}>
              {t(
                "From task tracking to real-time chat, our features are built to keep your team connected, organized, and moving forward—together.",
              )}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-12 md:gap-6">
            <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-secondary md:col-span-8">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <img
                src={vajra}
                alt="vajra"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute bottom-0 left-0 max-w-xl p-6 md:p-8">
                <h3 className={dz("text-xl font-medium text-black")}>
                  {t("What are we inviting you to do?")}
                </h3>

                <p className={dz("mt-3 text-xs leading-relaxed text-black/75")}>
                  {t(
                    "We're inviting you to take part in a shared spiritual journey. Recite the Vajra Guru mantra with presence, and help build a national offering of well-being that transcends generations.",
                  )}
                </p>

                <p className={dz("mt-3 text-xs italic leading-relaxed text-black/70")}>
                  {t(`"It's not just a practice. It's a gift of gratitude, created together."`)}
                </p>
              </div>
            </div>

            <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-muted md:col-span-4">
              <img
                src={oldman}
                alt="Old Man"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-muted md:col-span-4">
              <img
                src={guruappuser}
                alt="Guru App User"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-foreground md:col-span-8">
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/30 to-transparent" />
              <img
                src={beads}
                alt="Beads"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />

              <div className="absolute bottom-0 left-0 max-w-xl p-6 text-black md:p-8">
                <h3 className={dz("text-xl font-medium")}>{t("Why does it matter?")}</h3>

                <p className={dz("mt-3 text-xs leading-relaxed text-black/70")}>
                  {t(
                    "In addition to supporting mantra recitation, the app features a gamified experience of the eight manifestations of Guru Rinpoche. This element is not intended as a historical retelling but as a meaningful way for people to rediscover the manifestations and their significance.",
                  )}
                </p>

                <p className={dz("mt-3 text-xs italic leading-relaxed text-black/70")}>
                  {t(
                    `"When devotion meets unity, we turn a sacred sound into a national offering."`,
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="bento" className="pt-16 pb-24 md:py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 text-center md:mb-16">
            <p className={dz("mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent")}>
              {t("Glimpse of what's to come")}
            </p>
          </div>

          <div className="grid gap-4 md:gap-6 lg:grid-cols-10">
            <a
              href="#"
              className="group relative min-h-[420px] overflow-hidden rounded-3xl bg-foreground p-7 text-background transition-transform hover:scale-[1.01] md:min-h-[600px] md:p-10 lg:col-span-7"
            >
              <img
                src={malaHand}
                alt={t("Hand holding mala beads")}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                width={1024}
                height={1024}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="relative flex h-full flex-col justify-end gap-4">
                <h3
                  className={dz("max-w-xl text-3xl font-bold leading-tight text-white md:text-4xl")}
                >
                  {t("A Bead. A Count. A Blessing.")}
                </h3>

                <p
                  className={dz(
                    "max-w-lg text-sm italic leading-relaxed text-white/85 md:text-base",
                  )}
                >
                  {t(
                    `"A place where prayers travel the world benefiting others. Your recitations, your rhythm - captured in every count. Enhanced. Effortless. Exciting."`,
                  )}
                </p>
              </div>
            </a>

            <div className="relative min-h-[420px] overflow-hidden rounded-3xl bg-secondary md:min-h-[600px] lg:col-span-3">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src={nfc} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden pt-16 pb-24 md:py-12 px-6 md:px-10">
        <div className="relative mx-auto h-[40vh] min-h-[260px] max-w-[1200px] overflow-hidden rounded-3xl md:h-[60vh] md:min-h-[420px]">
          <img
            src={mala}
            alt={t("Elder turning a traditional prayer wheel")}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            width={1200}
            height={768}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center justify-center px-6 text-center md:items-end md:justify-start md:px-10 md:pb-14 md:text-left">
            <span
              className={dz(
                "italic max-w-3xl text-2xl font-bold leading-[1.05] text-white drop-shadow-lg md:text-4xl",
              )}
            >
              {t(
                `"A spiritual companion to keep track of your mantra recitations for the benefit of all sentient beings including yourself."`,
              )}
            </span>
          </div>
        </div>
      </section>

      <SiteFooter lang={lang} />
    </div>
  );
}
