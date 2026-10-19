import { useEffect, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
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
import tp from "@/assets/tp.jpg";
import { DevelopmentCard } from "@/components/ui/development-card";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";

const PARTNERS = [
  {
    title: "Prime Minister's Office",
    role: "Project Initiator",
    image: pmo,
  },
  {
    title: "Draktshang",
    role: "Principal Project Supporter",
    image: Draktshang,
  },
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
  {
    title: "WONS",
    role: "Hardware Delivery Partner",
    image: wons,
  },
  {
    title: "Wits'it",
    role: "Hardware Consultant",
    image: Wits,
  },
  {
    title: "Super FabLab",
    role: "Hardware Production Partner",
    image: SFablab,
  },
  {
    title: "Robotics and IoT Training Institute",
    role: "Training Affiliate",
    image: pmo,
  },
];

// Data array for the steps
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

export const Route = createFileRoute("/development")({
  head: () => ({
    meta: [
      { title: "Development — Guru App | Thabshay" },
      {
        name: "description",
        content: "Explore the collaboration, partners, and development behind the Guru App.",
      },
    ],
  }),
  component: RouteComponent,
});

/* =========================================================
   IMMERSIVE GALLERY SECTION
========================================================= */

const GAP = 1; // px gap between marquee items
const SPEED = 60; // px per second
const EDGE_GROW = 0.2; // extra scale at the screen edges (1.2x)

function ImmersiveGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pausedRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let itemWidth = 0;
    let setWidth = 0;
    let offset = 0;
    let rafId = 0;
    let lastTime = 0;

    const measure = () => {
      itemWidth = container.clientWidth / 5;
      container.style.setProperty("--item-w", `${itemWidth}px`);
      setWidth = PARTNERS.length * (itemWidth + GAP);
    };

    const applyCurve = () => {
      const centerX = container.clientWidth / 2;
      const half = centerX || 1;
      const step = itemWidth + GAP;

      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const center = i * step + itemWidth / 2 - offset;
        const t = Math.min(Math.abs(center - centerX) / half, 1);
        const scale = 1 + t * EDGE_GROW;
        el.style.transform = `scale(${scale})`;
      });
    };

    const animate = (time: number) => {
      if (!lastTime) lastTime = time;
      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      if (!pausedRef.current) {
        offset += SPEED * dt;
      }

      if (setWidth > 0 && offset >= setWidth) {
        offset -= setWidth;
      }

      track.style.transform = `translateX(${-offset}px)`;
      applyCurve();

      rafId = requestAnimationFrame(animate);
    };

    measure();

    if (reduceMotion) {
      track.style.transform = "translateX(0)";
      itemRefs.current.forEach((el) => {
        if (el) el.style.transform = "scale(1)";
      });
      return;
    }

    const onResize = () => measure();
    window.addEventListener("resize", onResize);

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-background pb-16 pt-24 text-white md:pb-24 md:pt-28">
      {/* Heading */}
      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <h1 className="mx-auto max-w-2xl font-serif text-3xl font-normal leading-tight tracking-tight sm:text-4xl md:text-[46px]">
          Explore a world where ideas move
          <br className="hidden sm:block" /> beyond the screen
        </h1>
      </div>

      {/* Horizontal logo marquee */}
      <div
        ref={containerRef}
        className="marquee relative mt-12 md:mt-16"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
      >
        {/* Left and right edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 bg-gradient-to-r from-black to-transparent sm:w-16 md:w-24" />

        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 bg-gradient-to-l from-black to-transparent sm:w-16 md:w-24" />

        <div ref={trackRef} className="marquee-track">
          {[...PARTNERS, ...PARTNERS].map((partner, index) => (
            <div
              key={`${partner.title}-${index}`}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className="marquee-item"
              aria-hidden={index >= PARTNERS.length}
            >
              <img
                src={partner.image}
                alt={partner.title}
                className="h-56 max-h-full w-full object-contain opacity-70 transition-opacity duration-500 hover:opacity-100"
                loading={index < 3 ? "eager" : "lazy"}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      {/* Marquee styling */}
      <style>{`
        .marquee {
          width: 100%;
          overflow: hidden;
        }

        .marquee-track {
          display: flex;
          width: max-content;
          align-items: center;
          will-change: transform;
        }

        .marquee-item {
          width: var(--item-w, 20vw);
          flex: none;
          margin-right: ${GAP}px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-origin: center;
          will-change: transform;
        }
      `}</style>
    </section>
  );
}

/* =========================================================
   DEVELOPMENT PAGE
========================================================= */

function RouteComponent() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Existing website header */}
      <SiteHeader active="development" />

      <main>
        {/* New immersive gallery section */}
        {/* <ImmersiveGallery /> */}

        {/* Collaboration Section */}
        <section className="relative bg-background pt-32 pb-24 text-foreground md:pt-40 md:pb-12">
          <div className="mx-auto max-w-6xl px-6">
            {/* Section Main Header / Title */}
            <div className="mb-12 text-center max-w-2xl mx-auto">
              <SectionHeader
                title="Collaboration by the nation"
                description="The Guru App is the result of a true collaboration by all sections of the society of
                Bhutan. Bringing citizens, IT professionals, youth, elderly, practitioners and all
                walks of life together."
              />
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              {/* Text Column (7 cols) */}

              <div className="md:col-span-7 space-y-6">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
                  Building an app for all
                </p>

                <h3 className="text-2xl font-bold tracking-tight">
                  How bridges are build between the generations
                </h3>
                <p className="text-muted-foreground text-lg">
                  App development is only 30% about technology, 70% is about the human factor. In an
                  age where it seems that technology divides and opposes the developers of the Guru
                  App bring a different approach and perspective. Making a purposeful product
                  mindfully. GEIPL (Green E-Integrated Pvt. Ltd.) is a company born out of the
                  passion from the youth of Bhutan to bring Bhutan's values and traditions to the
                  world through technology, Part of the app’s purpose is to help preserve the
                  tradition of vocal mantra recitations. Practitioners from various sites across
                  Bhutan have graciously contributed their voices, allowing everyone to take part in
                  this extraordinary experience.
                </p>

                {/* Bullets */}
                <div className="space-y-4">
                  {[
                    { text: "Explanation for point number one." },
                    { text: "Explanation for point number two." },
                    { text: "Explanation for point number three." },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-sm font-semibold text-accent">{i + 1}.</span>
                      <p className="text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image Column (5 cols) */}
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

        {/* power of a lineage section */}

        <section className="py-16 md:py-24 text-zinc-100">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">

            {/* Main Section Header */}
            <div className="mb-12 md:mb-16 text-center max-w-2xl mx-auto">
              <SectionHeader title="Infusing meaning and blessings" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">

              {/* Left Box: Image Only */}
              <div className="lg:col-span-5 rounded-[32px] overflow-hidden shadow-lg relative min-h-[320px]">
                <img
                  src={group}
                  alt="Interior design showcase"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Right Content Box */}
            {/* Right Content Box */}
              <div className="lg:col-span-7 bg-[#f7f5ef] rounded-[32px] overflow-hidden shadow-sm h-full grid grid-cols-1 md:grid-cols-12 items-stretch">

                {/* Left Side (Text taking up maximum space - 8 cols) */}
                <div className="md:col-span-8 p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
                  <h2 className="text-3xl sm:text-4xl font-light tracking-tight text-neutral-900 leading-tight">
                    The power of a{" "}
                    <span className="font-serif italic text-rose-600/90 text-[1.15em]">
                      lineage
                    </span>
                  </h2>

                  <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl">
                    To transcend our human nature when making prayers for peace
                    we went to Bhutan's most sacred site and request that all our
                    efforts bring benefit to all sentient beings. At Tiger's Nest
                    the project was blessed with the support of a long lineage
                    of compassion and devotion to all.
                  </p>
                </div>

                {/* Right Side (Arched Image - 4 cols) */}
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



        {/* gallery section */}

        <section className="relative overflow-hidden bg-background py-24 md:py-12">
          <div className="mx-auto max-w-[1200px] px-4">
            {/* Title and Badge Section */}
            <div className="mb-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                {/* <span className="inline-block rounded-md bg-orange-600 px-5 py-2 font-medium text-white shadow-md">
              Explore
            </span> */}
                <h2 className="mt-4 text-5xl font-bold tracking-tight text-foreground sm:text-5xl md:text-5xl">
                  A nation of technology <br /> and skill
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground sm:text-base">
                Journey through breathtaking landscapes, vibrant cultural hubs, and iconic landmarks
                across the globe.
              </p>
            </div>

            {/* Masonry / Grid Photo Layout */}
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Column 1: Santorini/Coastal Path */}
              <div className="flex flex-col gap-6">
                <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                  <img
                    src={ugyen}
                    alt="Santorini coastal stairs"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </div>

              {/* Column 2: Canyon Road + Mountain Cliff */}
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

              {/* Column 3: Hot Air Balloons + Venice Canal */}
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

              {/* Column 4: Alpine Lake & Traveler */}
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

        {/* Existing collaboration section */}
        <section className="relative bg-background py-24 text-foreground md:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeader
              title="Collaboration Vs. Competition"
              description="The call from the government of Bhutan was to bring to the Global Peace Prayer festival, a showcase of collaboration and skill from Bhutan's IT industry. GEIPL has brought together the best of the talented and skilled to serve a greater purpose and let the world know Bhutan's IT industry has arrived on the global stage."
            />

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PARTNERS.map((partner) => (
                <DevelopmentCard
                  key={partner.title}
                  title={partner.title}
                  role={partner.role}
                  image={partner.image}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Offering a playful experience */}
        <section className="bg-background py-12 md:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <SectionHeader
              title="Offering a playful experience"
              description="A playful mind is an open mind. That's why the developers have brought gamification 
            to the practice of mantra offering. Inspired by their traditions, families, friends, country and king, 
            the youthful talents of Bhutan have created a gamified experience to bring smiles and meaning to all generations."
            />
          </div>

          {/* Interactive Card Container */}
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
                  {/* Left Text details */}
                  <div className="w-full md:w-1/2 flex flex-col justify-between h-full space-y-4">
                    <span className="text-6xl sm:text-7xl font-light text-secondary/40 select-none">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-normal text-foreground mb-2">
                        {step.title.split(" ")[0]}{" "}
                        <span className="font-serif italic text-accent">
                          {step.title.split(" ").slice(1).join(" ")}
                        </span>
                      </h3>
                      <p className="mb-2 text-xs sm:text-sm italic">{step.tag}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-4">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Right Image Container */}
                  <div className="w-full md:w-1/2 h-48 sm:h-full rounded-2xl overflow-hidden shadow-inner relative">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10"></div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Step Navigation Dots / Indicators */}
          <div className="flex justify-center items-center gap-3 mt-12">
            {steps.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  activeStep === index ? "w-8 bg-accent" : "w-2.5 bg-border hover:bg-secondary/60"
                }`}
                aria-label={`Go to step ${index + 1}`}
              />
            ))}
          </div>
        </section>

      </main>

      {/* Existing website footer */}
      <SiteFooter />
    </div>
  );
}
