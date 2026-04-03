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
      className="relative bg-(--bg-footer) text-center pt-16 pb-8 px-6"
    >
      <h3 className="text-4xl md:text-6xl font-gerbil font-bold mb-4 whitespace-pre leading-tight">
        {title}
      </h3>
      <p className="py-2 px-4">{description}</p>
      <button className="mt-4 px-6 py-3 bg-black text-white rounded-full">
        {btnText}
      </button>

      <span className="absolute size-18 top-0 left-1/3 translate-x-4 z-10">
        <img src={Arrow1} alt="Arrow1" />
      </span>
      <span className="absolute size-18 top-0 left-1/3 translate-x-14 z-10">
        <img src={Arrow2} alt="Arrow2" />
      </span>
      <span className="absolute size-20 bottom-1/2 translate-y-1/2 right-32 z-10">
        <img src={Ellipse2} alt="Ellipse" />
      </span>
    </section>
  );
}
