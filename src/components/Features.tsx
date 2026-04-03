import Triangle from "/assets/triangle.svg";
import Square from "/assets/square.svg";
import Curve1 from "/assets/curve1.svg";

import HighlightedText from "../ui/HighlightedText";
import ScribbleText from "../ui/ScribbleText";

const feature1 = {
  title: "Tomorrow should\nbe better than today",
  description:
    "We are a team of strategists, designers communicators, researchers.\nTogeather, we belive that progress only happens when you refuse\nto play things safe.",
};

const feature2 = {
  title: "See how we can\nhelp you progress",
  description:
    "We add a layer of fearless insights and action that allows change\nmakers to accelerate their progress in areas such as brand, design\ndigital, comms and social research.",
};

export default function Features() {
  return (
    <section id="features" className="px-8 md:px-16 py-20 flex flex-col gap-8">
      {/* feature1 */}
      <div className="relative flex flex-col md:flex-row justify-between items-center">
        <div className="absolute w-40 h-40 top-0 left-1/2 -translate-x-1/2 rounded-full bg-red-400 blur-3xl opacity-40" />

        {/* about */}
        <div className="flex flex-col gap-4 w-1/2">
          <div className="font-gerbil font-bold text-2xl md:text-3xl whitespace-pre">
            <ScribbleText text="Tomorrow" />
            <span>{" should"}</span>
            <br />
            <span>{"be better than "}</span>
            <HighlightedText text="today" />
          </div>
          <div className="whitespace-pre tracking-tight font-semibold">
            {feature1.description}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span>Read more</span>{" "}
            <img src="icons/arrow.png" alt="arrow icon" className="w-8 h-2" />
          </div>
        </div>

        {/* image */}
        <div className="relative max-w-75">
          <span className="rounded-full w-full">
            <img src="images/feature1.png" alt="feature1" className="" />
          </span>
          <span className="absolute size-28 -top-2 -right-6 -z-10">
            <img src={Square} alt="Square" />
          </span>
        </div>
      </div>

      {/* feature2 */}
      <div className="relative flex flex-col md:flex-row justify-between items-center">
        <span className="absolute bottom-3/5 translate-y-1/4 left-32 -right-16 -z-10">
          <img src={Curve1} alt="Curve" />
        </span>

        {/* image */}
        <div className="relative max-w-75">
          <span className="rounded-full w-full">
            <img src="images/feature2.png" alt="feature2" className="" />
          </span>

          <span className="absolute size-28 top-0 -left-2 -z-10">
            <img src={Triangle} alt="Triangle" />
          </span>
          <span className="absolute size-28 -bottom-8 right-1 z-10">
            <img src={Triangle} alt="Triangle" />
          </span>
        </div>

        {/* about */}
        <div className="flex flex-col gap-4 w-1/2">
          <div className="font-gerbil font-bold text-2xl md:text-3xl whitespace-pre">
            <HighlightedText text="See" />
            <span>{" how we can"}</span>
            <br />
            <span>{"help you "}</span>
            <ScribbleText text="progress" />
          </div>
          <div className="whitespace-pre tracking-tight font-semibold">
            {feature2.description}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span>Read more</span>{" "}
            <img src="icons/arrow.png" alt="arrow icon" className="w-8 h-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
