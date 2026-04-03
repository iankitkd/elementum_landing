import RPerson1 from "/public/images/rperson1.png";
import RPerson2 from "/public/images/rperson2.png";
import RPerson3 from "/public/images/rperson3.png";
import RPerson4 from "/public/images/rperson4.png";
import RPerson5 from "/public/images/rperson5.png";
import RPerson6 from "/public/images/rperson6.png";
import RPerson7 from "/public/images/rperson7.png";
import RPerson8 from "/public/images/rperson8.png";

import Comma from "/public/assets/comma.png";
import CommaEnd from "/public/assets/comma_end.png";

import HighlightedText from "../ui/HighlightedText";
import ScribbleText from "../ui/ScribbleText";

// const title = "What our customer\nsays About Us";
const text = `Elementum  delivered the site with inthe timeline\n
as they requested. Inthe end, the client found a 50%\n
increase in traffic with in days since its launch. They\n
also had an impressive ability to use technologies that\n
the company hasn't used, which have also proved to\n
be easy to use and reliable`;

export default function Testimonials() {
  return (
    <section className="px-8 py-20 flex items-start gap-2">
      <LeftImages />
      <div className="text-center min-w-md">
        <h3 className="text-3xl font-gerbil font-bold mb-10 whitespace-pre">
          <HighlightedText text="What" />
          <span>{" our customer"}</span>
          <br />
          <span>{"says "}</span>
          <ScribbleText text="About Us" />
        </h3>

        <div className="relative bg-[#D7EEDD4D] p-8 rounded-xl max-w-md mx-auto shadow">
          <p className="leading-3 tracking-normal whitespace-pre">{text}</p>

          <span className="absolute size-10 left-2 top-4 z-10">
            <img src={Comma} alt="comma" />
          </span>
          <span className="absolute size-10 right-18 bottom-2 z-10">
            <img src={CommaEnd} alt="comma end" />
          </span>
        </div>
      </div>
      <RightImages />
    </section>
  );
}

function LeftImages() {
  return (
    <div className="relative flex-col w-full h-full min-h-84">
      <div className="size-18 absolute left-15 top-0">
        <img src={RPerson1} alt="Person1" className="w-full h-full" />
      </div>
      <div className="size-10 absolute left-10 top-[35%]">
        <img src={RPerson2} alt="Person2" className="w-full h-full" />
      </div>
      <div className="size-28 absolute left-30 top-[45%]">
        <img src={RPerson3} alt="Person3" className="w-full h-full" />
      </div>
      <div className="size-18 absolute left-4 top-[80%]">
        <img src={RPerson4} alt="Person4" className="w-full h-full" />
      </div>
    </div>
  );
}

function RightImages() {
  return (
    <div className="relative flex-col w-full h-full min-h-84">
      <div className="size-22 absolute right-15 top-0">
        <img src={RPerson5} alt="Person5" className="w-full h-full" />
      </div>
      <div className="size-12 absolute right-45 top-[12%]">
        <img src={RPerson6} alt="Person6" className="w-full h-full" />
      </div>
      <div className="size-16 absolute right-35 top-[40%]">
        <img src={RPerson7} alt="Person7" className="w-full h-full" />
      </div>
      <div className="size-34 absolute right-4 top-[60%]">
        <img src={RPerson8} alt="Person8" className="w-full h-full" />
      </div>
    </div>
  );
}
