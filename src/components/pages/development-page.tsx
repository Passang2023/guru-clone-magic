import { useState } from "react";
import SectionHeader from "@/components/ui/header";
import pmo from "@/assets/PMO_.png";
import Draktshang from "@/assets/draktshang.png";
import DMedia from "@/assets/DMedia_IP.png";
import Dculture from "@/assets/Dculture_DD.png";
import GovTech from "@/assets/govtech.png";
import wons from "@/assets/WONS.png";
import Wits from "@/assets/Wits.png";
import lotus from "@/assets/lotus.png";
import SFablab from "@/assets/SFablab.png";
import collaboration from "@/assets/collaboration.png";
import ugyen from "@/assets/ugyen_ugyen.png";
import chip from "@/assets/chip_testing.png";
import teaching from "@/assets/teaching.png";
import gijis from "@/assets/Gijs_Gayden.png";
import device from "@/assets/Device.png";
import chem from "@/assets/chem.png";
import group from "@/assets/group.jpg";
import labtop from "@/assets/Laptop.jpg";
import ugyena from "@/assets/ugyen_artist.png";
import namgay from "@/assets/namgay.png";
import Rito from "@/assets/Rito.png";
import tp from "@/assets/tp.jpg";
import { DevelopmentCard } from "@/components/ui/development-card";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import { useTranslation } from "@/lib/i18n";
import type { Language } from "@/lib/language";

const PARTNERS = [
  { title: "Prime Minister's Office", role: "Project Initiator", image: pmo },
  { title: "Draktshang", role: "Principal Project Supporter", image: Draktshang },
  {
    title: "Department of Media Creative Industry and IP",
    role: "Project Coordination",
    image: DMedia,
  },
  {
    title: "GovTech Department",
    role: "Technical Partner",
    image: GovTech,
  },
  {
    title: "Department of Culture and Dzongkha Development",
    role: "Cultural and Language Advisor",
    image: Dculture,
  },
  {
    title: "Lotus Studio Private Limited",
    role: "Principal Contractor",
    image: lotus,
  },
  { title: "WONS", role: "Hardware Delivery Partner", image: wons },
  { title: "Wits'it", role: "Hardware Consultant", image: Wits },
  { title: "Super FabLab", role: "Hardware Production Partner", image: SFablab },
  {
    title: "Robotics and IoT Training Institute",
    role: "Training Affiliate",
    image: Rito,
  },
];

const steps = [
  {
    number: "1",
    tag: "Animation that brings life to the connection with the past",
    title: "Concepts and inspiration from the past",
    description:
      "The profound wisdom (dharma) from Guru Rinpoche's existence, the blessings he still brings today, the inspiration for a meaningful life are all elements that have nurtured the creation of the animations in the Guru App.",
    image: ugyena,
  },
  {
    number: "2",
    tag: "Modern tools and skills, tradition dedication and motivation",
    title: "Handcrafted graphical assets",
    description:
      "A team of skilled graphic artist have put their love and dedication into providing the player with visually inspiring and mindful art. The practice of mantra offering gets extra rewards and meaning by the offering of visual experiences that symbolize the heart and soul of life in Bhutan.",
    image: namgay,
  },
  {
    number: "3",
    tag: "Examples of anything is possible with the right mindset",
    title: "IT professionals of the 21st century",
    description:
      "All the developers involved in the gamification of the mantra recitation are passionate about their work and a life-long learning journey. By the gracious gift from His Majesty through the Desuung Skilling Program they have found their passion and now use their skill and experience for public and private enterprises to deliver mindful games.",
    image: tp,
  },
];

const PLAYFUL_DESCRIPTION =
  "A playful mind is an open mind. That's why the developers have brought gamification to the practice of mantra offering. Inspired by their traditions, families, friends, country and king, the youthful talents of Bhutan have created a gamified experience to bring smiles and meaning to all generations.";

export function DevelopmentPage({ lang }: { lang: Language }) {
  const { t, dz } = useTranslation(lang);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="development" lang={lang} />

      <main>
        <section className="relative bg-background pt-32 pb-24 text-foreground md:pt-40 md:pb-12">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <SectionHeader
                title={t("Collaboration by the nation")}
                description={t(
                  "The Guru App is the result of a true collaboration by all sections of the society of Bhutan. Bringing citizens, IT professionals, youth, elderly, practitioners and all walks of life together.",
                )}
                maxWidthClassName={dz("max-w-3xl")}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-7 space-y-6">
                <p
                  className={dz(
                    "mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent",
                  )}
                >
                  {t("Building an app for all")}
                </p>

                <h3 className={dz("text-2xl font-bold tracking-tight")}>
                  {t("How bridges are build between the generations")}
                </h3>
                <p className={dz("text-muted-foreground text-lg")}>
                  {t(
                    "App development is only 30% about technology, 70% is about the human factor. In an age where it seems that technology divides and opposes the developers of the Guru App bring a different approach and perspective. Making a purposeful product mindfully. GEIPL (Green E-Integrated Pvt. Ltd.) is a company born out of the passion from the youth of Bhutan to bring Bhutan's values and traditions to the world through technology, Part of the app’s purpose is to help preserve the tradition of vocal mantra recitations. Practitioners from various sites across Bhutan have graciously contributed their voices, allowing everyone to take part in this extraordinary experience.",
                  )}
                </p>

                <div className="space-y-4">
                  {[
                    "Explanation for point number one.",
                    "Explanation for point number two.",
                    "Explanation for point number three.",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-sm font-semibold text-accent">{i + 1}.</span>
                      <p className={dz("text-sm leading-relaxed text-muted-foreground")}>
                        {t(item)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-border shadow-lg">
                  <img
                    src={collaboration}
                    alt="Visual feature"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 text-zinc-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-12 md:mb-16 text-center max-w-2xl mx-auto">
              <SectionHeader
                title={t("Infusing meaning and blessings")}
                maxWidthClassName={dz("max-w-3xl")}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-5 rounded-[32px] overflow-hidden shadow-lg relative min-h-[320px]">
                <img
                  src={group}
                  alt="Interior design showcase"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-7 bg-[#f7f5ef] rounded-[32px] overflow-hidden shadow-sm h-full grid grid-cols-1 md:grid-cols-12 items-stretch">
                <div className="md:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
                  <h2
                    className={dz(
                      "text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 leading-tight",
                    )}
                  >
                    {t("The power of a")}{" "}
                    <span className="font-serif italic text-rose-600/90 text-[1.15em]">
                      {t("lineage")}
                    </span>
                  </h2>

                  <p
                    className={dz("text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl")}
                  >
                    {t(
                      "To transcend our human nature when making prayers for peace we went to Bhutan's most sacred site and request that all our efforts bring benefit to all sentient beings. At Tiger's Nest the project was blessed with the support of a long lineage of compassion and devotion to all.",
                    )}
                  </p>
                </div>

                <div className="md:col-span-4 relative h-full min-h-[260px] md:min-h-0">
                  <div className="absolute inset-0 overflow-hidden md:rounded-l-[100px] md:left-[-30px] top-[-10%] bottom-[-10%] right-[-10%]">
                    <img
                      src={labtop}
                      alt="Laptop and ceremonial offerings"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-background py-24 md:py-12">
          <div className="mx-auto max-w-[1200px] px-4">
            <div className="mb-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2
                  className={dz(
                    "mt-4 text-5xl font-bold tracking-tight text-foreground sm:text-5xl md:text-5xl",
                  )}
                >
                  {t("A nation of technology")} <br /> {t("and skill")}
                </h2>
              </div>
              <p className={dz("max-w-md text-sm text-muted-foreground sm:text-base")}>
                {t(
                  "Journey through breathtaking landscapes, vibrant cultural hubs, and iconic landmarks across the globe.",
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col gap-6">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={ugyen}
                    alt="Santorini coastal stairs"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={gijis}
                    alt="Road through red canyon mountains"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={chem}
                    alt="Scenic mountain landscape over water"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={chip}
                    alt="Hot air balloons at sunrise"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={teaching}
                    alt="Venice canal gondola ride"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-6">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={device}
                    alt="Traveler looking at mountain lake"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative bg-background py-24 text-foreground md:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeader
              title={t("Collaboration Vs. Competition")}
              description={t(
                "The call from the government of Bhutan was to bring to the Global Peace Prayer festival, a showcase of collaboration and skill from Bhutan's IT industry. GEIPL has brought together the best of the talented and skilled to serve a greater purpose and let the world know Bhutan's IT industry has arrived on the global stage.",
              )}
              maxWidthClassName={dz("max-w-3xl")}
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PARTNERS.map((partner) => (
                <DevelopmentCard
                  key={partner.title}
                  title={t(partner.title)}
                  role={t(partner.role)}
                  image={partner.image}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-background py-12 md:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeader
              title={t("Offering a playful experience")}
              description={t(PLAYFUL_DESCRIPTION)}
              maxWidthClassName={dz("max-w-3xl")}
            />
          </div>

          <div className="relative max-w-5xl mx-auto h-[480px] sm:h-[420px]">
            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <div
                  key={index}
                  style={{ opacity: isActive ? 1 : 0 }}
                  className={`absolute inset-0 bg-card rounded-3xl p-6 sm:p-10 shadow-xl border border-border transition-opacity duration-500 ease-in-out flex flex-col md:flex-row gap-8 items-center justify-between overflow-hidden ${
                    isActive ? "pointer-events-auto" : "pointer-events-none"
                  }`}
                >
                  <div className="w-full md:w-1/2 flex flex-col justify-between h-full space-y-4">
                    <span className="text-6xl sm:text-7xl font-light text-secondary/40 select-none">
                      {step.number}
                    </span>
                    <div>
                      <h3 className={dz("text-xl sm:text-2xl font-normal text-foreground mb-2")}>
                        {t(step.title).split(" ")[0]}{" "}
                        <span className="font-serif italic text-accent">
                          {t(step.title).split(" ").slice(1).join(" ")}
                        </span>
                      </h3>
                      <p className={dz("mb-2 text-xs sm:text-sm italic")}>{t(step.tag)}</p>
                      <p
                        className={dz(
                          "text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-4",
                        )}
                      >
                        {t(step.description)}
                      </p>
                    </div>
                  </div>

                  <div className="w-full md:w-1/2 h-48 sm:h-full rounded-2xl overflow-hidden shadow-inner relative">
                    <img
                      src={step.image}
                      alt={t(step.title)}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10"></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center items-center gap-3 mt-12">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeStep === index ? "w-8 bg-accent" : "w-2.5 bg-border hover:bg-secondary/60"
                }`}
                aria-label={`${t("Go to step ")}${index + 1}`}
              />
            ))}
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}
