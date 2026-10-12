import { createFileRoute } from "@tanstack/react-router";
import SectionHeader from "@/components/ui/header";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Guru App | Thabshay" },
      {
        name: "description",
        content: "Learn about our identity, vision, and the values that guide the Guru App.",
      },
    ],
  }),
  component: RouteComponent,
});

function NavLink({
  href,
  children,
  active,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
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

function RouteComponent() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* =========================================================
          HEADER
      ========================================================= */}
      <SiteHeader active="about" />

      <main>
        <section className="relative overflow-hidden bg-[#f0f0f0] pt-32 md:py-20 md:pt-40">
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
            {/* Section Header */}
            <SectionHeader tagline="About Us" title="Our Identity, Vision and Values" />

            {/* Core Values */}
            <div className="relative z-20 mx-auto grid max-w-3xl grid-cols-2 overflow-hidden rounded-2xl bg-accent shadow-md">
              {[
                {
                  icon: "◉",
                  title: "Vision",
                },
                {
                  icon: "✥",
                  title: "Key Purpose",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex min-h-[110px] flex-col items-center justify-center px-6 py-6 text-center text-white transition-colors hover:bg-[#D9361E] md:min-h-[125px]"
                >
                  <span aria-hidden="true" className="mb-3 text-2xl leading-none md:text-3xl">
                    {item.icon}
                  </span>

                  <p className="text-sm font-semibold md:text-base">{item.title}</p>
                </div>
              ))}
            </div>

            {/* Vision & Mission */}
            <div className="relative z-10 -mt-5 rounded-2xl bg-white px-6 pb-8 pt-12 shadow-sm sm:px-8 md:-mt-7 md:px-12 md:pb-10 md:pt-14">
              <div className="grid gap-8 md:grid-cols-2 md:gap-0">
                {/* Vision */}
                <div className="md:border-r md:border-[#d6d6d6] md:pr-10">
                  <div className="mb-3 flex items-center gap-2">
                    <p className="max-w-md text-xs leading-relaxed text-[#30352f] md:text-sm">
                      The Guru App is a sacred digital initiative designed to unite individuals and
                      communities in a shared spiritual mission. The collective recitation of 7
                      billion Vajra Guru mantras.
                    </p>
                  </div>

                  <p className="max-w-md text-xs leading-relaxed text-[#30352f] md:text-sm">
                    Our Vision is to blend ancient tradition with modern technology, offering a
                    mindful way for people of all backgrounds to contribute to a collective act of
                    devotion wherever they are in the world.
                  </p>
                </div>

                {/* Purpose */}
                <div className="md:pl-10">
                  <div className="mb-3 flex items-center gap-2">
                    <p className="max-w-md text-xs leading-relaxed text-[#30352f] md:text-sm">
                      The Guru App came from the wish to offer a meaningful and lasting gift to the
                      world.
                    </p>
                  </div>
                  <ul className="max-w-md space-y-2 text-xs leading-relaxed text-[#30352f] md:text-sm">
                    <li className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>
                        Unite the compassion for all sentient beings into a shared experience
                      </span>
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>Record and reflect on your personal contributions</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>See the collective count grow inspiring unity and devotion</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>
                        Pre-register now to be the part of the launch and receive early access
                      </span>
                    </li>
                  </ul>

                  <p className="max-w-md text-xs leading-relaxed text-[#30352f] md:text-sm">
                    Whether you're a beginner or a lifelong practitioner, it offers a simple, sacred
                    way to connect with the spiritual community and contribute to a shared mission
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
          oral transmission youtube video
      ========================================================= */}

        <section className="relative overflow-hidden py-12 md:py-16">
          <div className="mx-auto max-w-[1200px] px-4">
            <SectionHeader
              title="Your Spiritual Offering Through the Guru App"
              description="Guru App Your Spiritual companion"
            />

            <div className="aspect-video overflow-hidden rounded-3xl shadow-lg">
              <iframe
                className="h-full w-full"
                src=" https://www.youtube.com/embed/RmJKosuoukM"
                title="Guru App Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* =========================================================
            FEATURES
      ========================================================= */}

        {/* <section id="features"className="relative overflow-hidden bg-[var(--gradient-sky)] py-20 bg-gradient-to-b from-[#f0f0f0] to-[#f0f0f0]"> */}
        {/* <div className="mx-auto max-w-7xl px-6 md:px-10"> */}
        {/* Section Heading */}
        {/* <SectionHeader
              title="Features"
              description="Thoughtfully designed tools to help you track your practice, build consistency, and stay connected to your spiritual journey."
              /> */}
        {/* <div className="mx-auto mb-12 max-w-3xl text-center md:mb-16"> */}
        {/* <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#263b2a]"> */}
        {/* Features */}
        {/* </p> */}

        {/* <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                A Simpler Way to Practice
            </h2> */}

        {/* <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:text-base">
                Thoughtfully designed tools to help you track your practice, build consistency, and stay connected to your spiritual journey.
            </p>
            </div> */}

        {/* Feature Cards */}
        {/* <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"> */}

        {/* Digital Chem */}
        {/* <div className="group relative min-h-[380px] overflow-hidden rounded-3xl bg-[#eee7da] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"> */}
        {/* Feature Number */}
        {/* <span className="absolute right-6 top-6 text-sm font-semibold text-foreground/30">
                01
                </span> */}

        {/* Icon */}
        {/* <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-xl text-[#263b2a]">
                <img
                    src={logo}
                    alt="Digital Chem"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div> */}

        {/* <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                    Digital Chem
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                    Swipe the screen as you would turn your chem to track your
                    mantra count. Your accumulation of merit flows into the
                    collective count. The Guru bead reappears after 108 counts
                    to indicate that you have completed one cycle.
                </p>
                </div> */}
        {/* </div> */}

        {/* Enhanced Chem */}
        {/* <div className="group relative min-h-[380px] overflow-hidden rounded-3xl bg-[#d9d0c0] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="absolute right-6 top-6 text-sm font-semibold text-foreground/30">
                02
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-xl text-[#263b2a]">
                ◈
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                    Enhanced Chem
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                    Enhance your existing chem practice with an NFC tag that
                    seamlessly transfers your mantra count to the app, making
                    traditional practice easier to track digitally.
                </p>
                </div>
            </div> */}

        {/* Voice Recognition */}
        {/* <div className="group relative min-h-[380px] overflow-hidden rounded-3xl bg-[#c7b9a3] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="absolute right-6 top-6 text-sm font-semibold text-foreground/30">
                03
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-xl text-[#263b2a]">
                ♫
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                    Voice Recognition
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                    Recite the prayer naturally and let voice recognition
                    register your mantra count, helping you maintain your
                    practice without manually tracking every recitation.
                </p>
                </div>
            </div> */}

        {/* Prostration Tracking */}
        {/* <div className="group relative min-h-[380px] overflow-hidden rounded-3xl bg-[#b9c4b0] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span className="absolute right-6 top-6 text-sm font-semibold text-foreground/30">
                04
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-xl text-[#263b2a]">
                ✥
                </div>

                <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                    Prostration Tracking
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                    Keep track of your prostrations and build a consistent
                    practice while contributing your personal progress to the
                    collective journey.
                </p>
                </div>
            </div> */}

        {/* </div> */}
        {/* </div> */}
        {/* </section> */}
      </main>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <SiteFooter />
    </div>
  );
}
