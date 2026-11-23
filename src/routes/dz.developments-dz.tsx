import { createFileRoute } from "@tanstack/react-router";
import { DevelopmentPage } from "@/components/pages/development-page";

export const Route = createFileRoute("/dz/developments-dz")({
  head: () => ({
    meta: [
      { title: "བཟོ་སྐྲུན། — གུ་རུ་ཨེཔ།" },
      {
        name: "description",
        content:
          "གུ་རུ་རིམ་ལུགས་འདི་ འབྲུག་རྒྱལ་ཁབ་ཀྱི་མི་སྡེ་ཁག་གི་མཉམ་འབྲེལ་ལུ་བརྟེན་བྱུང་པའི་གྲུབ་འབྲས་ཅིག་ཨིན།",
      },
    ],
  }),
  component: () => <DevelopmentPage lang="dz" />,
});
