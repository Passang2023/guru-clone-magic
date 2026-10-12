import DigitalChem from "@/assets/Digital_Mala.png";
import EnhancedChem from "@/assets/enhancechem.png";
import VoiceRecognition from "@/assets/Voice_Recitation.png";

const CARDS = [
  {
    title: "Digital Chem",
    description:
      "Swipe the screen as you would turn your chem to track your count. Your accumulation of merit flows into the collective count. The Guru bead reappears after 108 counts to indicate that you have completed one cycle.",
    image: DigitalChem,
    background: "#eee7da",
  },
  {
    title: "Enhanced Chem",
    description:
      "Enhance your existing chem practice with an NFC tag that seamlessly transfers your count to the app, making traditional counting easier to track digitally.",
    image: EnhancedChem,
    background: "#d9d0c0",
  },
  {
    title: "Voice Recognition",
    description:
      "By reciting the prayer correctly, your merit and prayer count will be registered, giving you another convenient way to record your practice.",
    image: VoiceRecognition,
    background: "#c7b9a3",
  },
];

type ExperienceCardsProps = {
  activeCard: number;
};

export function ExperienceCards({ activeCard }: ExperienceCardsProps) {
  const card = CARDS[activeCard];

  return (
    <div className="relative md:col-span-2">
      <div id="experience-scroll-track" className="relative md:h-[300vh]">
        <div className="md:sticky md:top-0 md:flex md:h-screen md:items-center">
          <div
            className="flex h-[70vh] max-h-[720px] min-h-[520px] w-full flex-col overflow-hidden rounded-3xl shadow-xl transition-colors duration-500"
            style={{ backgroundColor: card.background }}
          >
            {/* Image */}
            <div className="relative h-[55%] overflow-hidden">
              {CARDS.map((item, index) => (
                <img
                  key={item.title}
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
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

            {/* Text */}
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
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#a7794c]">
                    Feature 0{index + 1}
                  </p>

                  <h3 className="text-3xl font-light leading-tight text-[#252525] md:text-4xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#252525]/70 md:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
