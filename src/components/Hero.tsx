import Ellipse from "/public/assets/ellipse.svg";
import Curve1 from "/public/assets/hero_curve1.svg";
import Curve2 from "/public/assets/hero_curve2.svg";
import ScribbleText from "../ui/ScribbleText";
import HighlightedText from "../ui/HighlightedText";
import HeroImages from "./HeroImages";

const description =
  "We are a team of strategists, designers communicators, researchers. Togeather, we belive that progress only hghappens when you refuse to play things safe.";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center items-center px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      <div className="max-w-4xl text-center">
        <h2 className="relative text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-gerbil font-bold leading-tight sm:whitespace-pre">
          <span>{"The "}</span>
          <ScribbleText text={"thinkers"} />
          <span>{" and "}</span>
          <br className="hidden sm:block" />
          <span>{"doers were "}</span>
          <HighlightedText
            text="changing"
            bgColor="#FFC2EA"
            className="left-1/3 -right-2 -inset-y-1"
          />
          <br className="hidden sm:block" />
          <span>{" the "}</span>
          <HighlightedText text="status" />
          <span>{" Quo with"}</span>

          <span className="absolute hidden md:block size-16 2xl:size-18 bottom-1/3 translate-y-1/2 -right-20 2xl:-right-24 z-10">
            <img src={Ellipse} alt="Ellipse" />
          </span>
        </h2>

        <p className="mt-5 sm:mt-6 max-w-xl mx-auto text-sm sm:text-base leading-6 sm:leading-7 px-2 sm:px-0">
          {description}
        </p>
      </div>

      <HeroImages />

      <div className="absolute hidden md:flex left-0 top-1/2 z-10 gap-2 size-16 xl:size-20 -translate-y-1/2">
        <span>
          <img src={Curve1} alt="Curve1" />
        </span>

        <span>
          <img src={Curve2} alt="Curve2" />
        </span>
      </div>
    </section>
  );
}
