import { useEffect, useRef } from "react";
import video from "@/assets/video.mp4";
import { useTranslation } from "@/lib/i18n";
import type { Language } from "@/lib/language";

const CARDS = [
  {
    title: "Digital Chem",
    description:
      "Swipe the screen as you would turn your chem to track your count. Your accumulation of merit flows into the collective count. The Guru bead reappears after 108 counts to indicate that you have completed one cycle.",
    video: video,
  },
  {
    title: "Enhanced Chem",
    description:
      "Enhance your existing chem practice with an NFC tag that seamlessly transfers your count to the app, making traditional counting easier to track digitally.",
    video: video,
  },
  {
    title: "Voice Recognition",
    description:
      "By reciting the prayer correctly, your merit and prayer count will be registered, giving you another convenient way to record your practice.",
    video: video,
  },
];

type ExperienceCardsProps = {
  activeCard: number;
  onCardChange?: (index: number) => void;
  lang?: Language;
};

export function ExperienceCards({ activeCard, onCardChange, lang = "en" }: ExperienceCardsProps) {
  const { t, dz } = useTranslation(lang);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchStartX = useRef<number | null>(null);

  const totalCards = CARDS.length;

  const goToCard = (index: number) => {
    onCardChange?.((index + totalCards) % totalCards);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    if (window.innerWidth >= 1024 || touchStartX.current === null) {
      touchStartX.current = null;
      return;
    }

    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(delta) < 50) return;

    goToCard(delta < 0 ? activeCard + 1 : activeCard - 1);
  };

  useEffect(() => {
    videoRefs.current.forEach((vid, index) => {
      if (!vid) return;

      if (index === activeCard) {
        void vid.play().catch(() => {});
      } else {
        vid.pause();
        vid.currentTime = 0;
      }
    });
  }, [activeCard]);

  return (
    <div className="relative lg:col-span-2">
      <div id="experience-scroll-track" className="relative lg:h-[300vh]">
        <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex h-[70vh] max-h-[720px] min-h-[520px] w-full flex-col overflow-hidden rounded-3xl bg-card shadow-xl transition-colors duration-500 md:h-[55vh] md:max-h-[560px] md:min-h-[420px] lg:h-[70vh] lg:max-h-[720px] lg:min-h-[520px]"
          >
            {/* Video Section */}
            <div className="relative h-[65%] overflow-hidden bg-black">
              {CARDS.map((item, index) => (
                <video
                  key={item.title}
                  ref={(el) => {
                    videoRefs.current[index] = el;
                  }}
                  src={item.video}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    index === activeCard
                      ? "translate-y-0 opacity-100"
                      : index > activeCard
                        ? "translate-y-8 opacity-0"
                        : "-translate-y-8 opacity-0"
                  }`}
                />
              ))}
            </div>

            {/* Text Section */}
            <div className="grid flex-1 content-center p-6 md:p-8">
              {CARDS.map((item, index) => (
                <div
                  key={item.title}
                  className={`col-start-1 row-start-1 transition-all duration-700 ${
                    index === activeCard
                      ? "translate-y-0 opacity-100"
                      : index > activeCard
                        ? "translate-y-8 opacity-0"
                        : "-translate-y-8 opacity-0"
                  }`}
                >
                  <p
                    className={dz(
                      "mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-accent",
                    )}
                  >
                    {t("Feature 0")}
                    {index + 1}
                  </p>

                  <h3
                    className={dz("text-3xl font-light leading-tight text-foreground md:text-4xl")}
                  >
                    {t(item.title)}
                  </h3>

                  <p className={dz("mt-4 text-sm leading-7 text-muted-foreground md:text-base")}>
                    {t(item.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Card navigator (mobile & tablet) */}
          <div className="mt-6 flex items-center justify-center gap-3 lg:hidden">
            {CARDS.map((item, index) => (
              <button
                key={item.title}
                type="button"
                aria-label={`${t("Go to ")}${t(item.title)}`}

                aria-current={index === activeCard}
                onClick={() => goToCard(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === activeCard ? "w-8 bg-accent" : "w-2 bg-border"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
