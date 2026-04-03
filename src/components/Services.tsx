import Curve2 from "/assets/curve2.svg";

import HighlightedText from "../ui/HighlightedText";
import ScribbleText from "../ui/ScribbleText";

const services = [
  {
    id: "1",
    name: `Office of multiple
interest content`,
    text: "Colaborative & partnership",
  },
  {
    id: "2",
    name: `The hanger US Air force
digital experimental`,
    text: "We talk about our weight",
  },
  {
    id: "3",
    name: `Delta faucet content,
social, digital`,
    text: "Piloting digital confidence",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-16 lg:py-20 2xl:py-26 overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-6">
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-gerbil font-bold mb-2 md:mb-10 leading-tight whitespace-pre-line md:whitespace-pre shrink-0">
          <span>{"What we "}</span>
          <HighlightedText text="can" />
          <br className="hidden md:block" />
          <ScribbleText text=" offer" />
          <span>{" you!"}</span>
        </h3>

        <div className="relative w-full hidden md:block">
          <span className="absolute bottom-0 left-1/3 2xl:left-2/3 -right-5 sm:-right-8 md:-right-12 lg:-right-16 xl:-right-20">
            <img src={Curve2} alt="Curve" />
          </span>
        </div>
      </div>

      <div>
        {services.map((s) => (
          <div
            key={s.id}
            className={`grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 py-6 border-t ${s.id === "3" && "border-b"} border-(--border) hover:scale-103 transition-all duration-300`}
          >
            <span className="whitespace-pre-line md:whitespace-pre text-base sm:text-lg">
              {s.name}
            </span>
            <div className="md:col-span-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <span className="font-gerbil leading-tight font-bold text-xl sm:text-2xl md:text-3xl max-w-2xl">
                {s.text}
              </span>
              <a href="#" className="self-start sm:self-auto shrink-0">
                <img
                  src="icons/arrow.png"
                  alt="arrow icon"
                  className="w-8 h-2"
                />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
