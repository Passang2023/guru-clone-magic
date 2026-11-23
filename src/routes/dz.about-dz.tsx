import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/pages/about-page";

export const Route = createFileRoute("/dz/about-dz")({
  head: () => ({
    meta: [
      { title: "ཁ་གསལ་ཤོག། — གུ་རུ་ཨེཔ།" },
      {
        name: "description",
        content:
          "ཁྱོད་ར་རྩིས་ཏེ་ སེམས་ཅན་ག་ར་ལུ་ ཕན་ཐོགས་འབྱུང་ནི་གི་དོན་ལུ་ ཁྱོད་རའི་ མན་ངག་བཀླགས་མི་ཚུ་ བལྟ་བརྟོག་འབད་ནིའི་དོན་ལུ་ ཆོས་དང་འབྲེལ་བའི་ ཆ་རོགས་ཅིག།",
      },
    ],
  }),
  component: () => <AboutPage lang="dz" />,
});
