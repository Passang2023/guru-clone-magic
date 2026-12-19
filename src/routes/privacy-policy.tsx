import { createFileRoute } from "@tanstack/react-router";
import { PrivacyPolicyPage } from "@/components/pages/privacy-policy-page";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Guru App | Thabshay" },
      {
        name: "description",
        content:
          "Read the Guru App privacy policy to learn how we collect, use, and protect your personal information.",
      },
      { property: "og:title", content: "Privacy Policy — Guru App" },
      {
        property: "og:description",
        content:
          "Learn how Guru App collects, uses, and protects your personal information.",
      },
    ],
  }),
  component: () => <PrivacyPolicyPage lang="en" />,
});
