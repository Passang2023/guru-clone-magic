import { useEffect } from "react";

export function ExperienceScrollController() {
  useEffect(() => {
    const section = document.getElementById("experience");
    const track = document.getElementById("experience-scroll-track");

    if (!section || !track) return;

    let lastCard = -1;

    const handleScroll = () => {
      if (window.innerWidth < 1024) return;

      const rect = track.getBoundingClientRect();
      const scrollableDistance = track.offsetHeight - window.innerHeight;

      if (scrollableDistance <= 0) return;

      const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollableDistance));

      const nextCard = Math.min(2, Math.floor(progress * 3));

      if (nextCard === lastCard) return;
      lastCard = nextCard;

      section.dispatchEvent(
        new CustomEvent("experience-card-change", {
          detail: nextCard,
        }),
      );
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return null;
}
