import Guruapp from "@/assets/Guruapp_logo.png";

export function SiteFooter() {
  return (
    <footer
      id="download"
      className="border-t border-border bg-background/70 backdrop-blur-xl py-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-10">
        <span className="text-sm text-muted-foreground md:flex-1 md:text-left">
          Copyright 2026 ©
        </span>

        <img src={Guruapp} alt="Guru App" className="h-8 w-6" />

        <p className="text-sm text-muted-foreground md:flex-1 md:text-right">
          Designed &amp; Developed by{" "}
          <a
            href="https://lotusstudio.bt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Lotus Studio"
            className="underline-offset-4 hover:underline"
          >
            Lotus Studio
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
