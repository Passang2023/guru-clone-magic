import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import SectionHeader from "@/components/ui/header";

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
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader active="download" />

      <main className="pt-28 md:pt-32">

         {/* =========================================================
           Get the Guru App Section
      ========================================================= */}
        <section className="py-10 text-foreground sm:py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Left Column - Main Image */}
              <div className="flex items-center justify-center">
                <img
                  src="https://cdn.prod.website-files.com/6836f204dc9391ae51342488/690c82d065396b0d1be643ea_qr%20no.png"
                  alt="Guru App"
                  loading="lazy"
                  className="h-auto w-full max-w-md object-contain lg:max-w-full"
                />
              </div>

              {/* Right Column - App Information */}
                <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                <SectionHeader
                  title="Get the Guru App"
                  description="Take your mantra practice anywhere. Download the app for Android and iOS, or simply scan the QR code."
                />

                {/* App Store QR Codes */}
                <div className="grid w-full max-w-xs grid-cols-1 gap-6 sm:max-w-md sm:grid-cols-2 sm:gap-8 md:max-w-lg">
                  {/* Google Play */}
                  <div className="flex flex-col items-center gap-4">
                    <a
                      href="https://play.google.com/store/apps/details?id=com.bazaguru.guruapp"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Download Guru App on Google Play"
                      className="flex w-full items-center justify-center rounded-2xl border border-border bg-white p-3 shadow-sm transition-transform duration-300 hover:scale-105 sm:p-4"
                    >
                      <img
                        src="https://cdn.prod.website-files.com/6836f204dc9391ae51342488/690c2461ecac8fd841dbbed7_Android%20QR%20Code.png"
                        alt="Scan to download Guru App on Google Play"
                        loading="lazy"
                        className="aspect-square w-full max-w-44 object-contain"
                      />
                    </a>

                    <a
                      href="https://play.google.com/store/apps/details?id=com.bazaguru.guruapp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground hover:text-background sm:text-base"
                    >
                      Google Play
                    </a>
                  </div>

                  {/* Apple App Store */}
                  <div className="flex flex-col items-center gap-4">
                    <a
                      href="https://apps.apple.com/bt/app/guru-app/id6752633444"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Download Guru App on the App Store"
                      className="flex w-full items-center justify-center rounded-2xl border border-border bg-white p-3 shadow-sm transition-transform duration-300 hover:scale-105 sm:p-4"
                    >
                      <img
                        src="https://cdn.prod.website-files.com/6836f204dc9391ae51342488/690c247a30cb0e6f64121904_App%20Store%20Qr%20code.png"
                        alt="Scan to download Guru App on the Apple App Store"
                        loading="lazy"
                        className="aspect-square w-full max-w-44 object-contain"
                      />
                    </a>

                    <a
                      href="https://apps.apple.com/bt/app/guru-app/id6752633444"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground hover:text-background sm:text-base"
                    >
                      App Store
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================
                  User Guide Video Section
              ========================================================= */}
            <section className="relative overflow-hidden py-12 md:py-16">
          <div className="mx-auto max-w-[1200px] px-4">
            <SectionHeader
              title="Watch the Guru App User Guide"
              description="Learn how to login, explore events, and use all features step-by-step."
            />

            <div className="aspect-video overflow-hidden rounded-3xl shadow-lg">
              <iframe
                className="h-full w-full"
                src="https://youtu.be/0mfjTpj0WZ0?si=r-kIKaVn8qF2YKVY"
                title="Guru App Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
