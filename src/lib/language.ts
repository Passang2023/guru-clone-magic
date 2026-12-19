export type Language = "en" | "dz";

export type PageKey =
  | "home"
  | "about"
  | "development"
  | "download"
  | "announcements"
  | "announcement-end-of-service"
  | "privacy-policy";

export const NAV_ITEMS: Record<Language, { key: PageKey; href: string; label: string }[]> = {
  en: [
    { key: "home", href: "/", label: "Home" },
    { key: "about", href: "/about", label: "About" },
    { key: "development", href: "/development", label: "Development" },
    { key: "download", href: "/download", label: "Download App" },
    { key: "announcements", href: "/announcements", label: "Announcements" },
  ],
  dz: [
    { key: "home", href: "/dz/home-dz", label: "གདོང་ཤོག།" },
    { key: "about", href: "/dz/about-dz", label: "ཁ་གསལ་ཤོག།" },
    { key: "development", href: "/dz/developments-dz", label: "བཟོ་སྐྲུན།" },
    { key: "download", href: "/dz/download-app", label: "རིམ་ལུགས་ཕབ་ལེན་འབད།" },
    { key: "announcements", href: "/announcements", label: "Announcements" },
  ],
};

export const LANGUAGE_HREFS: Record<PageKey, Record<Language, string>> = {
  home: { en: "/", dz: "/dz/home-dz" },
  about: { en: "/about", dz: "/dz/about-dz" },
  development: { en: "/development", dz: "/dz/developments-dz" },
  download: { en: "/download", dz: "/dz/download-app" },
  announcements: { en: "/announcements", dz: "/announcements" },
  "announcement-end-of-service": {
    en: "/announcements/end-of-service",
    dz: "/announcements/end-of-service",
  },
  "privacy-policy": { en: "/privacy-policy", dz: "/privacy-policy" },
};
