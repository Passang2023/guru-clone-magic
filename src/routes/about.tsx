import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/pages/about-page";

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
  component: () => <AboutPage lang="en" />,
});
