import Ellipse from "/public/assets/ellipse.svg";
import Curve1 from "/public/assets/hero_curve1.svg";
import Curve2 from "/public/assets/hero_curve2.svg";
import ScribbleText from "../ui/ScribbleText";
import HighlightedText from "../ui/HighlightedText";
import HeroImages from "./HeroImages";

// const heading = "The thinkers and \ndoers were changing \nthe status Quo with";
const description =
  "We are a team of strategists, designers communicators, researchers. Togeather, we belive that progress only hghappens when you refuse to play things safe.";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex flex-col justify-center items-center px-6 md:px-16 py-16"
    >
      <div className="max-w-4xl text-center">
        <h2 className="relative text-4xl md:text-6xl font-gerbil font-bold whitespace-pre leading-tight">
          <span>{"The "}</span>
          <ScribbleText text={"thinkers"} />
          <span>{" and"}</span>
          <br />
          <span>{"doers were "}</span>
          <HighlightedText
            text="changing"
            bgColor="#FFC2EA"
            className="left-1/3 -right-2 -inset-y-1"
          />
          <br />
          <span>{" the "}</span>
          <HighlightedText text="status" />
          <span>{" Quo with"}</span>

          <span className="absolute size-18 bottom-1/3 translate-y-1/2 -right-24 z-10">
            <img src={Ellipse} alt="Ellipse" />
          </span>
        </h2>

        <p className="mt-6 max-w-xl mx-auto">{description}</p>
      </div>

      <HeroImages />

      <div className="absolute left-0 top-1/2 z-10 flex gap-2 size-20">
        <span className="">
          <img src={Curve1} alt="Curve1" />
        </span>

        <span className="">
          <img src={Curve2} alt="Curve2" />
        </span>
      </div>
    </section>
  );
}
