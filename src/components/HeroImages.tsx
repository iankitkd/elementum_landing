import Person1 from "/public/images/person1.png";
import Person2 from "/public/images/person2.png";
import Person3 from "/public/images/person3.png";
import Person4 from "/public/images/person4.png";
import Person5 from "/public/images/person5.png";
import Person6 from "/public/images/person6.png";
import Person7 from "/public/images/person7.png";
import Person8 from "/public/images/person8.png";

export default function HeroImages() {
  return (
    <div className="relative w-full max-w-350 h-32 sm:h-40 md:h-48 lg:h-54 mt-8 sm:mt-10 py-4 flex">
      <div className="size-14 sm:size-18 md:size-24 lg:size-28 absolute left-0 bottom-[5%]">
        <img src={Person1} alt="Person1" className="w-full h-full" />
      </div>
      <div className="size-14 sm:size-18 md:size-24 lg:size-28 absolute left-[8%] bottom-[20%]">
        <img src={Person2} alt="Person2" className="w-full h-full" />
      </div>
      <div className="size-14 sm:size-18 md:size-24 lg:size-28 absolute left-[28%] sm:left-[30%] bottom-[40%]">
        <img src={Person3} alt="Person3" className="w-full h-full" />
      </div>
      <div className="size-14 sm:size-18 md:size-24 lg:size-28 absolute left-[40%] bottom-0">
        <img src={Person4} alt="Person4" className="w-full h-full" />
      </div>
      <div className="size-14 sm:size-18 md:size-24 lg:size-28 absolute left-[58%] sm:left-[60%] bottom-[25%]">
        <img src={Person5} alt="Person5" className="w-full h-full" />
      </div>
      <div className="size-14 sm:size-18 md:size-24 lg:size-28 absolute left-[68%] bottom-[8%]">
        <img src={Person6} alt="Person6" className="w-full h-full" />
      </div>
      <div className="size-14 sm:size-18 md:size-24 lg:size-28 absolute left-[80%] bottom-[40%]">
        <img src={Person7} alt="Person7" className="w-full h-full" />
      </div>
      <div className="size-14 sm:size-18 md:size-24 lg:size-28 absolute left-[88%] sm:left-[90%] bottom-[5%] -translate-x-full sm:translate-x-0">
        <img src={Person8} alt="Person8" className="w-full h-full" />
      </div>
    </div>
  );
}
