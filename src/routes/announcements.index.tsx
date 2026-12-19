import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementsPage } from "@/components/pages/announcements-page";

export const Route = createFileRoute("/announcements/")({
  head: () => ({
    meta: [
      { title: "Announcements — Guru App | Thabshay" },
      {
        name: "description",
        content: "News and updates from the Guru App team.",
      },
      { property: "og:title", content: "Announcements — Guru App" },
      {
        property: "og:description",
        content: "News and updates from the Guru App team.",
      },
    ],
  }),
  component: () => <AnnouncementsPage lang="en" />,
});
