import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/pages/home-page";

export const Route = createFileRoute("/dz/home-dz")({
  head: () => ({
    meta: [
      { title: "གུ་རུ་ཨེཔ། — ཐབས༌ཤེས།" },
      {
        name: "description",
        content: "ཁྱོད་ཀྱི་མཆོད་པ་ཁག་ཆེཝ་ལས་ ད་རིས་ཐབས་ཤེས་བཏོན་ད།",
      },
    ],
  }),
  component: () => <HomePage lang="dz" />,
});
