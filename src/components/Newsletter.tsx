import Ellipse2 from "/assets/ellipse2.svg";
import Arrow1 from "/assets/arrow1.svg";
import Arrow2 from "/assets/arrow2.svg";

const title = "Subscribe to\nour newsletter";
const description = "To make your stay special and even more memorable";
const btnText = "Subscribe Now";

export default function Newsletter() {
  return (
    <section
      id="newsletter"
      className="relative bg-(--bg-footer) text-center pt-14 sm:pt-16 pb-8 px-5 sm:px-6 overflow-hidden"
    >
      <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-gerbil font-bold mb-4 whitespace-pre-line md:whitespace-pre leading-tight">
        {title}
      </h3>
      <p className="py-2 px-4 max-w-xl mx-auto text-sm sm:text-base leading-6 sm:leading-7">
        {description}
      </p>
      <button className="mt-4 px-5 sm:px-6 py-3 bg-black text-white rounded-full text-sm sm:text-base">
        {btnText}
      </button>

      <span className="absolute hidden md:block size-14 lg:size-18 top-0 left-1/3 translate-x-4 z-10">
        <img src={Arrow1} alt="Arrow1" />
      </span>
      <span className="absolute hidden md:block size-14 lg:size-18 top-0 left-1/3 translate-x-14 z-10">
        <img src={Arrow2} alt="Arrow2" />
      </span>
      <span className="absolute hidden lg:block size-16 xl:size-20 bottom-1/2 translate-y-1/2 right-12 xl:right-32 z-10">
        <img src={Ellipse2} alt="Ellipse" />
      </span>
    </section>
  );
}
