import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import heroStatue from "@/assets/hero-statue.jpg";
import prayerWheel from "@/assets/prayer-wheel.jpg";
import malaHand from "@/assets/mala-hand.jpg";
import dharmaDoor from "@/assets/dharma-door.png";
import logo from "@/assets/logo.png";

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

function NavLink({ href, children, active }: { href: string; children: React.ReactNode; active?: boolean }) {
  return (
    <a
      href={href}
      className={`text-sm font-medium transition-colors hover:text-accent ${
        active ? "text-accent" : "text-foreground/80"
      }`}
    >
      {children}
    </a>
  );
}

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
            <textPath href="#circlePath">{label} • {label} • </textPath>
          </text>
        </svg>
      </span>
      <svg className="h-6 w-6 text-primary-foreground transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M5 12h14M13 5l7 7-7 7" />
      </svg>
    </a>
  );
}

function Index() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed left-1/2 top-4 z-50 w-[min(95%,1200px)] -translate-x-1/2 rounded-full border border-border/60 bg-background/70 px-4 py-3 backdrop-blur-xl md:px-6">
        <div className="flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2">
            <img src={logo} alt="Guru App logo" className="h-8 w-8" />
          </a>
          <nav className="hidden items-center gap-6 md:flex">
            <NavLink href="#" active>Home</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#development">Development</NavLink>
            <NavLink href="#download">Download App</NavLink>
            <span className="text-sm text-muted-foreground">EN | <span className="font-serif">ཇོང་ཁ</span></span>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
        <img
          src={heroStatue}
          alt="Golden Guru Rinpoche statue with stupas and devotees"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 md:px-10">
          <h1 className="text-5xl font-bold tracking-tight text-white drop-shadow-lg md:text-8xl">
            Thabshay
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/90 drop-shadow md:text-xl">
            Your offering today determines your Thabshay tomorrow.
          </p>
        </div>
      </section>

      {/* Offer your merit */}
      <section className="relative overflow-hidden bg-[var(--gradient-sky)] py-32">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-12 px-6 text-center md:px-10">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-accent">
            Your Offering Matters
          </p>
          <h2 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl">
            Offer your merit <br />
            <span className="italic text-accent">to the world</span>
          </h2>
          <CircleButton href="#bento" label="Find your Thabshay" />
        </div>
      </section>

      {/* Story section */}
      <section id="about" className="relative overflow-hidden bg-background py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 md:grid-cols-2 md:px-10">
          <div className="relative">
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
          </div>
          <div className="space-y-8">
            <h2 className="text-5xl font-bold leading-tight tracking-tight md:text-6xl">
              Unlock <br />
              <span className="text-accent">Guru Rinpoche's</span> <br />
              story for the world.
            </h2>
            <p className="max-w-md text-lg text-muted-foreground">
              A digital companion crafted with reverence — bringing the eight manifestations
              of Guru Rinpoche to a new generation through devotion, story, and play.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-sm font-medium text-background transition-transform hover:scale-105"
            >
              Learn More
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* Divider with dharma wheel */}
      <section className="relative bg-background py-16">
        <div className="mx-auto flex max-w-7xl justify-center px-6">
          <img src={dharmaDoor} alt="Ornate dharma wheel" className="h-40 w-auto opacity-90" loading="lazy" />
        </div>
      </section>

      {/* Bento - Glimpse */}
      <section id="bento" className="bg-background py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="mb-12 text-center text-sm font-medium uppercase tracking-[0.3em] text-accent">
            Glimpse of what's to come
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <a href="#" className="group relative overflow-hidden rounded-3xl bg-foreground p-10 text-background transition-transform hover:scale-[1.01] md:row-span-2">
              <img
                src={malaHand}
                alt="Hand holding mala beads"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                width={1024}
                height={1024}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="relative flex h-full min-h-[480px] flex-col justify-end gap-4">
                <h3 className="text-4xl font-bold leading-tight text-white">
                  A Bead. A Count. A Blessing.
                </h3>
                <p className="max-w-md italic text-white/85">
                  "A place where prayers travel the world benefiting others. Your recitations,
                  your rhythm — captured in every count. Enhanced. Effortless. Exciting."
                </p>
              </div>
            </a>
            <div className="rounded-3xl bg-secondary p-10">
              <img src={logo} alt="NFC tag device logo" className="h-16 w-16" loading="lazy" />
              <p className="mt-6 text-2xl font-medium leading-snug text-secondary-foreground">
                "A spiritual companion to keep track of your mantra recitations for the benefit
                of all sentient beings — including yourself."
              </p>
            </div>
            <div id="download" className="rounded-3xl border border-border bg-card p-10 shadow-sm">
              <h3 className="text-3xl font-bold">Pre-Register</h3>
              <p className="mt-2 text-muted-foreground">
                Be the first to know when the Guru App goes live.
              </p>
              {submitted ? (
                <p className="mt-6 rounded-2xl bg-secondary p-4 text-secondary-foreground">
                  Thank you! Your submission has been received.
                </p>
              ) : (
                <form
                  className="mt-6 space-y-3"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <input
                    required
                    type="text"
                    placeholder="Name"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none ring-ring focus:ring-2"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none ring-ring focus:ring-2"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none ring-ring focus:ring-2"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[var(--gradient-gold)] px-4 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition-transform hover:scale-[1.02]"
                  >
                    Register
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Unity section */}
      <section id="development" className="relative overflow-hidden">
        <div className="relative h-[60vh] min-h-[420px] w-full">
          <img
            src={prayerWheel}
            alt="Elder turning a traditional prayer wheel"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            width={1600}
            height={1024}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-end px-6 pb-16 md:px-10">
            <h2 className="max-w-2xl text-4xl font-bold leading-tight text-white drop-shadow-lg md:text-6xl">
              One purpose. One practice. <br />
              <span className="italic">A timeless act of unity.</span>
            </h2>
          </div>
        </div>

        <div className="mx-auto grid max-w-7xl gap-16 px-6 py-24 md:grid-cols-2 md:px-10">
          <div>
            <h3 className="text-3xl font-bold">What are we inviting you to do?</h3>
            <p className="mt-6 text-lg text-muted-foreground">
              We're inviting you to take part in a shared spiritual journey. Recite the Vajra
              Guru mantra with presence, and help build a national offering of well-being that
              transcends generations.
            </p>
            <p className="mt-6 text-xl font-semibold italic text-accent">
              "It's not just a practice. It's a gift of gratitude, created together."
            </p>
          </div>
          <div>
            <h3 className="text-3xl font-bold">Why does it matter?</h3>
            <p className="mt-6 text-lg text-muted-foreground">
              In addition to supporting mantra recitation, the app features a gamified experience
              of the eight manifestations of Guru Rinpoche. This element is not a historical
              retelling but a meaningful way to rediscover the manifestations and their
              significance, inspiring deeper engagement with both the spiritual teachings and the
              historical traditions of Vajrayana Buddhism.
            </p>
            <p className="mt-6 text-xl font-semibold italic text-accent">
              "When devotion meets unity, we turn a sacred sound into a national offering."
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-secondary/40 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-10">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Guru App" className="h-8 w-8" />
            <span className="text-sm text-muted-foreground">Copyright 2025 ©</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Designed & Developed with devotion.
          </p>
        </div>
      </footer>
    </div>
  );
}
