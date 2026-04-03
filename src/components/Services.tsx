import Curve2 from "/assets/curve2.svg";

// const title = "What we can\noffer you!";

import HighlightedText from "../ui/HighlightedText";
import ScribbleText from "../ui/ScribbleText";

const services = [
  {
    id: "1",
    name: "Office of multiple\ninterest content",
    text: "Colaborative & partnership",
  },
  {
    id: "2",
    name: "The hanger US Air force\ndigital experimental",
    text: "We talk about our weight",
  },
  {
    id: "3",
    name: "Delta faucet content,\nsocial, digital",
    text: "Piloting digital confidence",
  },
];

export default function Services() {
  return (
    <section id="services" className="px-8 md:px-16 py-20">
      <div className="flex items-end gap-4">
        <h3 className=" text-3xl md:text-5xl font-gerbil font-bold mb-10 leading-tight whitespace-pre">
          <span>{"What we "}</span>
          <HighlightedText text="can" />
          <br />
          <ScribbleText text="offer" />
          <span>{" you!"}</span>
        </h3>

        <div className="relative w-full">
          <span className="absolute bottom-0 left-1/3 -right-16">
            <img src={Curve2} alt="Curve" />
          </span>
        </div>
      </div>

      <div className="">
        {services.map((s) => (
          <div
            key={s.id}
            className={`grid grid-cols-4 py-6 border-t ${s.id === "3" && "border-b"} border-(--border)`}
          >
            <span className="whitespace-pre text-lg">{s.name}</span>
            <div className="col-span-3 flex justify-between items-center">
              <span className="font-gerbil leading-tight font-bold text-2xl md:text-3xl">
                {s.text}
              </span>
              <a href="#">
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
