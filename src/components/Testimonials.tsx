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

const text = `Elementum delivered the site with inthe timeline as they requested. Inthe end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable`;

export default function Testimonials() {
  return (
    <section className="px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-14 sm:py-16 lg:py-20 flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-2 overflow-hidden">
      <div className="hidden lg:block w-full">
        <LeftImages />
      </div>
      <div className="text-center w-full max-w-md lg:min-w-md lg:max-w-none">
        <h3 className="text-3xl sm:text-4xl font-gerbil font-bold mb-8 sm:mb-10 whitespace-pre-line lg:whitespace-pre leading-tight">
          <HighlightedText text="What" />
          <span>{" our customer"}</span>
          <br className="hidden lg:block" />
          <span>{" says "}</span>
          <ScribbleText text="About Us" />
        </h3>

        <div className="relative bg-[#D7EEDD4D] px-8 py-6 sm:py-8 rounded-xl max-w-md mx-auto shadow">
          <p className="leading-6 sm:leading-7 tracking-normal max-w-md text-sm sm:text-base text-left sm:text-center">
            {text}
          </p>

          <span className="absolute size-7 sm:size-10 left-0 sm:left-1 top-6 sm:top-6 z-10">
            <img src={Comma} alt="comma" />
          </span>
          <span className="absolute size-7 sm:size-10 right-0 sm:right-8 lg:right-18 bottom-2 z-10">
            <img src={CommaEnd} alt="comma end" />
          </span>
        </div>
      </div>
      <div className="hidden lg:block w-full">
        <RightImages />
      </div>
    </section>
  );
}

function LeftImages() {
  return (
    <div className="relative flex-col w-full h-full min-h-84 xl:min-h-96">
      <div className="size-14 xl:size-18 absolute left-6 xl:left-15 top-0">
        <img src={RPerson1} alt="Person1" className="w-full h-full" />
      </div>
      <div className="size-8 xl:size-10 absolute left-4 xl:left-10 top-[35%]">
        <img src={RPerson2} alt="Person2" className="w-full h-full" />
      </div>
      <div className="size-20 xl:size-28 absolute left-18 xl:left-30 top-[45%]">
        <img src={RPerson3} alt="Person3" className="w-full h-full" />
      </div>
      <div className="size-14 xl:size-18 absolute left-2 xl:left-4 top-[80%]">
        <img src={RPerson4} alt="Person4" className="w-full h-full" />
      </div>
    </div>
  );
}

function RightImages() {
  return (
    <div className="relative flex-col w-full h-full min-h-84 xl:min-h-96">
      <div className="size-18 xl:size-22 absolute right-6 xl:right-15 top-0">
        <img src={RPerson5} alt="Person5" className="w-full h-full" />
      </div>
      <div className="size-10 xl:size-12 absolute right-20 xl:right-45 top-[12%]">
        <img src={RPerson6} alt="Person6" className="w-full h-full" />
      </div>
      <div className="size-12 xl:size-16 absolute right-14 xl:right-35 top-[40%]">
        <img src={RPerson7} alt="Person7" className="w-full h-full" />
      </div>
      <div className="size-24 xl:size-34 absolute right-2 xl:right-4 top-[60%]">
        <img src={RPerson8} alt="Person8" className="w-full h-full" />
      </div>
    </div>
  );
}
