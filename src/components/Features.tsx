import Triangle from "/assets/triangle.svg";
import Square from "/assets/square.svg";
import Curve1 from "/assets/curve1.svg";

import HighlightedText from "../ui/HighlightedText";
import ScribbleText from "../ui/ScribbleText";

const feature1 = {
  title: `Tomorrow should
be better than today`,
  description: `We are a team of strategists, designers communicators, researchers.
Togeather, we belive that progress only happens when you refuse
to play things safe.`,
};

const feature2 = {
  title: `See how we can
help you progress`,
  description: `We add a layer of fearless insights and action that allows change
makers to accelerate their progress in areas such as brand, design
digital, comms and social research.`,
};

export default function Features() {
  return (
    <section
      id="features"
      className="px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-16 lg:py-20 flex flex-col gap-14 lg:gap-18 overflow-hidden"
    >
      <div className="relative flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-16">
        <div className="absolute w-28 h-28 sm:w-32 sm:h-32 lg:w-40 lg:h-40 top-0 left-1/2 -translate-x-1/2 rounded-full bg-red-400 blur-3xl opacity-40" />

        <div className="flex flex-col gap-4 w-full lg:w-1/2 text-center lg:text-left">
          <div className="font-gerbil font-bold text-2xl sm:text-3xl md:text-4xl whitespace-pre-line lg:whitespace-pre">
            <ScribbleText text="Tomorrow" />
            <span>{" should "}</span>
            <br className="hidden lg:block" />
            <span>{"be better than "}</span>
            <HighlightedText text="today" />
          </div>
          <div className="max-w-md mx-auto lg:mx-0 lg:text-left tracking-tight font-semibold text-sm sm:text-base leading-6 sm:leading-7">
            {feature1.description}
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-4 text-sm">
            <span>Read more</span>
            <img src="icons/arrow.png" alt="arrow icon" className="w-8 h-2" />
          </div>
        </div>

        <div className="relative max-w-64 sm:max-w-72 lg:max-w-75 w-full">
          <span className="rounded-full w-full block">
            <img
              src="images/feature1.png"
              alt="feature1"
              className="w-full h-auto"
            />
          </span>
          <span className="absolute size-20 sm:size-24 lg:size-28 -top-2 right-0 sm:-right-4 lg:-right-6 -z-10">
            <img src={Square} alt="Square" />
          </span>
        </div>
      </div>

      <div className="relative flex flex-col lg:flex-row justify-between items-center gap-10 lg:gap-16">
        <span className="absolute hidden lg:block bottom-3/5 translate-y-1/4 left-24 xl:left-32 -right-5 sm:-right-8 md:-right-12 lg:-right-16 xl:-right-20 -z-10">
          <img src={Curve1} alt="Curve" />
        </span>

        <div className="relative max-w-64 sm:max-w-72 lg:max-w-75 w-full order-2 lg:order-1">
          <span className="rounded-full w-full block">
            <img
              src="images/feature2.png"
              alt="feature2"
              className="w-full h-auto"
            />
          </span>

          <span className="absolute size-20 sm:size-24 lg:size-28 top-0 left-0 sm:-left-2 -z-10">
            <img src={Triangle} alt="Triangle" />
          </span>
          <span className="absolute size-20 sm:size-24 lg:size-28 -bottom-6 sm:-bottom-8 right-1 z-10">
            <img src={Triangle} alt="Triangle" />
          </span>
        </div>

        <div className="flex flex-col gap-4 w-full lg:w-1/2 text-center lg:text-left order-1 lg:order-2">
          <div className="font-gerbil font-bold text-2xl sm:text-3xl md:text-4xl whitespace-pre-line lg:whitespace-pre">
            <HighlightedText text="See" />
            <span>{" how we can "}</span>
            <br className="hidden lg:block" />
            <span>{"help you "}</span>
            <ScribbleText text="progress" />
          </div>
          <div className="max-w-md mx-auto lg:mx-0 lg:text-left tracking-tight font-semibold text-sm sm:text-base leading-6 sm:leading-7">
            {feature2.description}
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-4 text-sm">
            <span>Read more</span>
            <img src="icons/arrow.png" alt="arrow icon" className="w-8 h-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
