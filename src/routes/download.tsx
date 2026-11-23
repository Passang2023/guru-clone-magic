import { createFileRoute } from "@tanstack/react-router";
import { DownloadPage } from "@/components/pages/download-page";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Download — Guru App | Thabshay" },
      {
        name: "description",
        content: "Download the Guru App for Android and iOS, or scan the QR code.",
      },
    ],
  }),
  component: () => <DownloadPage lang="en" />,
});
