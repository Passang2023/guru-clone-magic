import { useState } from "react";
import { Menu } from "lucide-react";

import Guruapp from "@/assets/Guruapp_logo.png";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

type SiteHeaderProps = {
  active?: "home" | "about" | "development" | "download";
};

function NavLink({
  href,
  children,
  active,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className={`text-sm font-medium transition-colors hover:text-accent ${
        active ? "text-accent" : "text-foreground/80"
      }`}
    >
      {children}
    </a>
  );
}

export function SiteHeader({ active }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home", key: "home" },
    { href: "/about", label: "About", key: "about" },
    { href: "/development", label: "Development", key: "development" },
    { href: "/download", label: "Download App", key: "download" },
  ] as const;

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[min(95%,1200px)] -translate-x-1/2 rounded-full border border-border/60 bg-background/70 px-4 py-3 backdrop-blur-xl md:px-6">
      <div className="flex items-center justify-between gap-4">
        <a href="/" className="flex items-center gap-2">
          <img src={Guruapp} alt="Guru App logo" className="h-8 w-6" />
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink key={item.key} href={item.href} active={active === item.key}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground/80 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-3/4 max-w-xs">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <nav className="mt-6 flex flex-col gap-1">
              {navItems.map((item) => (
                <SheetClose asChild key={item.key}>
                  <a
                    href={item.href}
                    className={`rounded-md px-3 py-2.5 text-base font-medium transition-colors hover:text-accent ${
                      active === item.key ? "text-accent" : "text-foreground/80"
                    }`}
                  >
                    {item.label}
                  </a>
                </SheetClose>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
