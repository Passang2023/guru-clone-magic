import { createFileRoute } from "@tanstack/react-router";
import SectionHeader from "@/components/ui/header";
import pmo from "@/assets/PMO_.png";
import Draktshang from "@/assets/Draktshang.png";
import DMedia from "@/assets/DMedia_IP.png";
import Dculture from "@/assets/Dculture_DD.png";
import GovTech from "@/assets/govtech.png";
import wons from "@/assets/WONS.png";
import Wits from "@/assets/Wits.png";
import lotus from "@/assets/lotus.png";
import SFablab from "@/assets/SFablab.png";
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
    role: "Technical partner",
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
    role: "Hardware delivery partner",
    image: wons,
  },
  {
    title: "Wits'it",
    role: "Hardware consultant",
    image: Wits,
  },
  {
    title: "Super FabLab",
    role: "Hardware production partner",
    image: SFablab,
  },
  {
    title: "Robotics and IoT Training Institute",
    role: "Training Affiliate",
    image: pmo,
  },
];

export const Route = createFileRoute("/development")({
  head: () => ({
    meta: [
      { title: "Development — Guru App | Thabshay" },
      {
        name: "description",
        content: "Explore the tools and features being developed for the Guru App.",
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
      <SiteHeader active="development" />

      <main>
        <section className="relative overflow-hidden bg-[#f0f0f0] pb-20 pt-32 md:pt-40">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            {/* Section Header */}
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
      </main>

      {/* =========================================================
          FOOTER
      ========================================================= */}
      <SiteFooter />
    </div>
  );
}
