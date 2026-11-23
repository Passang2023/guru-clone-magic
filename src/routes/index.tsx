import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/pages/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guru App — Thabshay | Your Offering Matters" },
      {
        name: "description",
        content:
          "A spiritual companion to keep track of your mantra recitations for the benefit of all sentient beings. Find your Thabshay today.",
      },
      { property: "og:title", content: "Guru App — Thabshay" },
      {
        property: "og:description",
        content: "Offer your merit to the world. Pre-register for the Guru App.",
      },
    ],
  }),
  component: () => <HomePage lang="en" />,
});
