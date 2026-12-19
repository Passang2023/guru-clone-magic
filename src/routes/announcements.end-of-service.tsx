import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementEndOfServicePage } from "@/components/pages/announcement-end-of-service-page";

export const Route = createFileRoute("/announcements/end-of-service")({
  head: () => ({
    meta: [
      { title: "End of Service — Guru App | Thabshay" },
      {
        name: "description",
        content:
          "An announcement from the Guru App team about the completion of the Guru App service.",
      },
      {
        property: "og:title",
        content: "A Dedication Complete: The Guru App services coming to an end",
      },
      {
        property: "og:description",
        content:
          "Guru App will be discontinued from Nyilo (Winter Solstice), 2nd January 2027.",
      },
    ],
  }),
  component: () => <AnnouncementEndOfServicePage lang="en" />,
});
