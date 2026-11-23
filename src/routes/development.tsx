import { createFileRoute } from "@tanstack/react-router";
import { DevelopmentPage } from "@/components/pages/development-page";

export const Route = createFileRoute("/development")({
  head: () => ({
    meta: [
      { title: "Development — Guru App | Thabshay" },
      {
        name: "description",
        content: "Explore the collaboration, partners, and development behind the Guru App.",
      },
    ],
  }),
  component: () => <DevelopmentPage lang="en" />,
});
