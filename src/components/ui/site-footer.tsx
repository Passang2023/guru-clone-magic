import Guruapp from "@/assets/Guruapp_logo.png";
import { useTranslation } from "@/lib/i18n";
import type { Language } from "@/lib/language";

export function SiteFooter({ lang = "en" }: { lang?: Language }) {
  const { t, dz } = useTranslation(lang);

  return (
    <footer
      id="download"
      className="border-t border-border bg-background/70 backdrop-blur-xl py-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-10">
        <div className="flex flex-col items-center gap-2 md:flex-1 md:items-start">
          <span className={dz("text-sm text-muted-foreground")}>{t("Copyright 2026 ©")}</span>
          <a
            href="/privacy-policy"
            className={dz(
              "text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline",
            )}
          >
            {t("Privacy Policy")}
          </a>
        </div>

        <img src={Guruapp} alt="Guru App" className="h-8 w-6" />

        <p className={dz("text-sm text-muted-foreground md:flex-1 md:text-right")}>
          {t("Designed & Developed by")}{" "}
          <a
            href="https://lotusstudio.bt"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("Visit Lotus Studio")}
            className="underline-offset-4 hover:underline"
          >
            lotusstudio.bt
          </a>
          .
        </p>
      </div>
    </footer>
  );
}
