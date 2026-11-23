import { createFileRoute } from "@tanstack/react-router";
import { DownloadPage } from "@/components/pages/download-page";

export const Route = createFileRoute("/dz/download-app")({
  head: () => ({
    meta: [
      { title: "རིམ་ལུགས་ཕབ་ལེན་འབད། — གུ་རུ་ཨེཔ།" },
      {
        name: "description",
        content:
          "ཁྱོད་ཀྱིས་སྔགས་འདི་ ག་ཏེ་ར་འབད་རུང་བགྱང་ཚུགས། ཨེན་ཌོའིཌ་དང་ཨའེ་ཨོ་ཨེསི་གི་དོན་ལུ་ རིམ་ལུགས་ཕབ་ལེན་འབད།",
      },
    ],
  }),
  component: () => <DownloadPage lang="dz" />,
});
