import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import heroStatue from "@/assets/hero-statue.jpg";
import herosection from "@/assets/herosection.png";
import prayerWheel from "@/assets/prayer-wheel.jpg";
import malaHand from "@/assets/mala-hand.jpg";
import dharmaDoor from "@/assets/dharma-door.png";
import DigitalChem from "@/assets/Digital_Mala.png";
import EnhancedChem from "@/assets/enhancechem.png";
import VoiceRecognition from "@/assets/Voice_Recitation.png";
import oldman from "@/assets/oldman.jpg";
import guruappuser from "@/assets/guruappuserlogin.webp";
import chem from "@/assets/chem.png";
import hung from "@/assets/hung.png";
import { ExperienceScrollController } from "@/components/ui/scroll";
import { ExperienceCards } from "@/components/ui/experience-cards";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guru App — Thabshay | Your Offering Matters" },
      {
        name: "description",
        content:
          "A spiritual companion to keep track of your mantra recitations for the benefit of all sentient beings. Find your Thabshay today.",
      },
      { property: "og:title", content: "Guru App — Thabshay" },
      {
        property: "og:description",
        content: "Offer your merit to the world. Pre-register for the Guru App.",
      },
    ],
  }),
  component: Index,
});

function CircleButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      className="group relative inline-flex h-32 w-32 items-center justify-center rounded-full bg-[var(--gradient-gold)] shadow-[var(--shadow-soft)] transition-transform hover:scale-105"
      aria-label={label}
    >
      <span className="absolute inset-0 animate-[spin_18s_linear_infinite] rounded-full">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <defs>
            <path id="circlePath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
          </defs>

          <text className="fill-primary-foreground text-[8px] tracking-[0.3em]">
            <textPath href="#circlePath">
              {label} • {label} •
            </textPath>
          </text>
        </svg>
      </span>

      <svg
        className="h-6 w-6 text-primary-foreground transition-transform group-hover:translate-x-1"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 12h14M13 5l7 7-7 7" />
      </svg>
    </a>
  );
}

function Index() {
  const [submitted, setSubmitted] = useState(false);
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
      {/* =========================================================
          HEADER
      ========================================================= */}
      <SiteHeader active="home" />

      {/* =========================================================
          HERO
      ========================================================= */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img
          src={herosection}
          alt="Golden Guru Rinpoche statue with stupas and devotees"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 md:px-10 md:pb-24">
          <h1 className="text-5xl font-bold tracking-tight text-white drop-shadow-lg md:text-8xl">
            Thabshay
          </h1>

          <p className="mt-4 max-w-xl text-lg text-white drop-shadow md:text-xl">
            Your offering today determines your Thabshay tomorrow.
          </p>
        </div>
      </section>

      {/* =========================================================
            CENTER IMAGE + FOUR FEATURE CARDS
        ========================================================= */}
      <section className="relative overflow-hidden bg-background py-24 md:py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Section Heading */}
          <div className="mx-auto mb-16 max-w-2xl text-center md:mb-20">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              A Practice Made Simple
            </p>

            <h2 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Your practice.
              <span className="italic text-accent">Your offering.</span>
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">
              A simple and meaningful way to keep your practice connected, consistent, and part of
              something greater.
            </p>
          </div>

          {/* Main Layout */}
          <div className="grid items-center gap-10 md:grid-cols-[1fr_1.2fr_1fr] md:gap-12">
            {/* LEFT COLUMN */}
            <div className="flex flex-col gap-10">
              {/* Card 1 */}
              <div className="group text-left md:text-right">
                <div className="flex items-start gap-4 md:flex-row-reverse">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    01
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">Track Your Practice</h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Keep track of every recitation and watch your practice grow one count at a
                      time.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="group text-left md:text-right">
                <div className="flex items-start gap-4 md:flex-row-reverse">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    02
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">Offer Your Merit</h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Your individual practice becomes part of a collective offering for the benefit
                      of all.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CENTER IMAGE */}
            <div className="relative mx-auto w-full max-w-[420px]">
              {/* Decorative Circle */}
              <div className="absolute -inset-6 rounded-full border border-accent/10 md:-inset-10" />
              <div className="absolute -inset-12 rounded-full border border-accent/5 md:-inset-16" />

              {/* Image */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-[var(--shadow-soft)]">
                <img
                  src={malaHand}
                  alt="Hand holding mala beads"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  width={1024}
                  height={1024}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="flex flex-col gap-10">
              {/* Card 3 */}
              <div className="group text-left">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    03
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">Recite With Ease</h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Use digital counting, NFC, or voice recognition to make your practice
                      effortless.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 4 */}
              <div className="group text-left">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                    04
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">Practice Together</h3>

                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      Connect your personal devotion with a shared journey of compassion and unity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          OFFER YOUR MERIT
      ========================================================= */}
      {/* <section className="relative overflow-hidden bg-[var(--gradient-sky)] py-24 md:py-32">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-6 text-center md:px-10">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-accent">
            Your Offering Matters
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight text-foreground md:text-7xl">
            Offer your merit
            <br />
            <span className="italic text-accent">
              to the world
            </span>
          </h2>

          <div className="mt-10">
            <CircleButton
              href="#bento"
              label="Find your Thabshay"
            />
          </div>
        </div>
      </section> */}

      {/* =========================================================
          STORY / ABOUT
      ========================================================= */}
      {/* <section id="about"className="relative overflow-hidden bg-background py-24 md:py-32"> */}
      {/* <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2 md:gap-20 md:px-10"> */}
      {/* Image */}
      {/* <div className="relative">
            <div className="aspect-[3/4] overflow-hidden rounded-3xl shadow-[var(--shadow-soft)]">
              <img
                src={heroStatue}
                alt="Guru Rinpoche depiction symbolizing the inspiration behind Guru App"
                loading="lazy"
                className="h-full w-full object-cover"
                width={1200}
                height={1600}
              />
            </div>
          </div> */}

      {/* Content */}
      {/* <div className="max-w-xl">
            <h2 className="text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">
              Unlock
              <br />
              <span className="text-accent">
                Guru Rinpoche's
              </span>
              <br />
              story for the world.
            </h2>

            <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-foreground">
              A digital companion crafted with reverence — bringing
              the eight manifestations of Guru Rinpoche to a new
              generation through devotion, story, and play.
            </p>

            <a
              href="#"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-transform hover:scale-105"
            >
              Learn More

              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div> */}
      {/* </div> */}
      {/* </section> */}

      {/* =========================================================
          DHARMA WHEEL DIVIDER
      ========================================================= */}
      {/* <section className="relative bg-background py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl justify-center px-6 md:px-10">
          <img
            src={dharmaDoor}
            alt="Ornate dharma wheel"
            className="h-32 w-auto opacity-90 md:h-40"
            loading="lazy"
          />
        </div>
      </section> */}

      {/* =========================================================
    USER EXPERIENCE — SCROLL-DRIVEN 60/40 LAYOUT
========================================================= */}

      {/* User Experience Section */}
      <section id="experience" className="relative bg-[#f5f3ef] text-[#252525]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-5 md:gap-8 md:px-10">
          {/* LEFT SIDE — 60% WIDTH */}
          <div className="flex flex-col justify-center py-16 md:col-span-3 md:sticky md:top-0 md:h-screen">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              User Experience
            </p>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              A more meaningful
              <br />
              way to practice.
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground pt-8">
              Discover a thoughtful digital experience designed to bring your spiritual practice
              into everyday life. Explore mantras, count recitations, and build a consistent
              practice wherever you are.
            </p>

            {/* <div className="mt-8 flex gap-3">
              {[0, 1, 2].map((index) => (
                <span
                  key={index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeCard === index ? "w-10 bg-[#a7794c]" : "w-4 bg-gray-300"
                  }`}
                />
              ))}
            </div> */}
          </div>

          {/* RIGHT SIDE — 40% WIDTH */}
          <ExperienceCards activeCard={activeCard} />
        </div>

        {/* Scroll controller */}
        <ExperienceScrollController />
      </section>

      {/* =========================================================
          ONE PURPOSE / ONE PRACTICE
      ========================================================= */}
      <section className="relative overflow-hidden bg-[var(--gradient-sky)] py-24 md:py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Heading */}
          <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl">
              One purpose. One practice.
              <br />A timeless act of unity.
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              From task tracking to real-time chat, our features are built to keep your team
              connected, organized, and moving forward—together.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid gap-4 md:grid-cols-12 md:gap-6">
            {/* Large Card */}
            <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-[#d8c7ad] md:col-span-8">
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 max-w-xl p-6 md:p-8">
                <h3 className="text-xl font-medium text-white">What are we inviting you to do?</h3>

                <p className="mt-3 text-xs leading-relaxed text-white/75">
                  We're inviting you to take part in a shared spiritual journey. Recite the Vajra
                  Guru mantra with presence, and help build a national offering of well-being that
                  transcends generations.
                </p>

                <p className="mt-3 text-xs italic leading-relaxed text-white/70">
                  "It's not just a practice. It's a gift of gratitude, created together."
                </p>
              </div>
            </div>

            {/* Image Card */}
            <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-[#eee7da] md:col-span-4">
              <img
                src={oldman}
                alt="Old Man"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Image Card */}
            <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-[#c1ae94] md:col-span-4">
              <img
                src={guruappuser}
                alt="Guru App User"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Why does it matter */}
            <div className="group relative h-[300px] overflow-hidden rounded-3xl bg-[#59694e] md:col-span-8">
              <div className="absolute inset-0 bg-gradient-to-r from-[#59694e]/90 via-[#59694e]/30 to-transparent" />

              <div className="absolute bottom-0 left-0 max-w-xl p-6 text-white md:p-8">
                <h3 className="text-xl font-medium">Why does it matter?</h3>

                <p className="mt-3 text-xs leading-relaxed text-white/70">
                  In addition to supporting mantra recitation, the app features a gamified
                  experience of the eight manifestations of Guru Rinpoche. This element is not
                  intended as a historical retelling but as a meaningful way for people to
                  rediscover the manifestations and their significance.
                </p>

                <p className="mt-3 text-xs italic leading-relaxed text-white/70">
                  "When devotion meets unity, we turn a sacred sound into a national offering."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          GLIMPSE OF WHAT'S TO COME
      ========================================================= */}
      <section id="bento" className="bg-background py-24 md:py-12">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {/* Heading */}
          <div className="mb-12 text-center md:mb-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-accent">
              Glimpse of what's to come
            </p>
          </div>

          {/* 60 / 40 Grid */}
          <div className="grid gap-4 md:grid-cols-10 md:gap-6">
            {/* Image Card - 60% */}
            <a
              href="#"
              className="group relative min-h-[420px] overflow-hidden rounded-3xl bg-foreground p-7 text-background transition-transform hover:scale-[1.01] md:col-span-6 md:min-h-[600px] md:p-10"
            >
              <img
                src={malaHand}
                alt="Hand holding mala beads"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                width={1024}
                height={1024}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

              <div className="relative flex h-full flex-col justify-end gap-4">
                <h3 className="max-w-xl text-3xl font-bold leading-tight text-white md:text-4xl">
                  A Bead. A Count. A Blessing.
                </h3>

                <p className="max-w-lg text-sm italic leading-relaxed text-white/85 md:text-base">
                  "A place where prayers travel the world benefiting others. Your recitations, your
                  rhythm — captured in every count. Enhanced. Effortless. Exciting."
                </p>
              </div>
            </a>

            {/* Video Card - 40% */}
            <div className="relative min-h-[420px] overflow-hidden rounded-3xl bg-secondary md:col-span-4 md:min-h-[600px]">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
              >
                <source src="" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          PRAYER WHEEL
      ========================================================= */}
      <section className="relative overflow-hidden py-24 md:py-12">
        <div className="relative mx-auto h-[60vh] min-h-[420px] max-w-[1200px] overflow-hidden rounded-3xl">
          <img
            src={prayerWheel}
            alt="Elder turning a traditional prayer wheel"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            width={1200}
            height={768}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-6 pb-10 md:px-10 md:pb-14">
            <span className="italic max-w-3xl text-4xl font-bold leading-[1.05] text-white drop-shadow-lg md:text-4xl">
              “A spiritual companion to keep track of your mantra recitations for the benefit of all
              sentient beings including yourself.”
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <SiteFooter />
    </div>
  );
}
