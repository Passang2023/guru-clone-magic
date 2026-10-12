import Guruapp from "@/assets/Guruapp_logo.png";

type SiteHeaderProps = {
  active?: "home" | "about" | "development";
};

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

export function SiteHeader({ active }: SiteHeaderProps) {
  return (
    <header className="fixed left-1/2 top-4 z-50 w-[min(95%,1200px)] -translate-x-1/2 rounded-full border border-border/60 bg-background/70 px-4 py-3 backdrop-blur-xl md:px-6">
      <div className="flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2">
          <img src={Guruapp} alt="Guru App logo" className="h-8 w-6" />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          <NavLink href="/" active={active === "home"}>
            Home
          </NavLink>

          <NavLink href="/about" active={active === "about"}>
            About
          </NavLink>

          <NavLink href="/development" active={active === "development"}>
            Development
          </NavLink>

          <NavLink href="/#download">Download App</NavLink>
        </nav>
      </div>
    </header>
  );
}
