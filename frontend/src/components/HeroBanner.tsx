import { useEffect, useState } from "react";
import Banner1 from "../assets/banner/hero1.png";
import Banner2 from "../assets/banner/hero2.png";
import Banner3 from "../assets/banner/hero3.png";
import Button from "./Button";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { SlHeart } from "react-icons/sl";
function HeroBanner() {
  const HeroBanner_Slide = [
    {
      id: 1,

      tag: "NEW SEASON COLLECTION",

      title: "Style That Fits Your",

      highlight: "Vibe",
      categories: ["Fashion", "Electronics", "Games", "Beauty", "More"],

      buttonText: "Shop Now",

      image: Banner1,

      bgGradient: "from-[#e9ded6] via-[#f1e7df] to-[#d8c0b0]",
    },
    {
      id: 2,

      tag: "LEVEL UP YOUR PLAY",

      title: "Dominate Every",

      highlight: "Arena",

      categories: ["Consoles", "Controllers", "Headsets", "Gaming PC", "More"],

      buttonText: "Explore Gaming",

      image: Banner2,

      bgGradient: "from-[#e2d9f3] via-[#ede7f9] to-[#d0c2eb]",
    },
    {
      id: 3,

      tag: "FRESH & DELICIOUS",

      title: "Cravings Delivered",

      highlight: "Fresh",

      categories: ["Snacks", "Beverages", "Organic", "Gourmet", "More"],

      buttonText: "Order Now",

      image: Banner3,

      bgGradient: "from-[#fde8d7] via-[#fff1e6] to-[#fbd3b4]",
    },
  ];
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const currentSlide = HeroBanner_Slide[activeIndex];
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HeroBanner_Slide.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + HeroBanner_Slide.length) % HeroBanner_Slide.length,
    );
  };
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, 3000);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section className="py-3 px-15">
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className={`relative bg-gradient-to-r ${currentSlide.bgGradient} min-h-[380px] rounded-xl items-center  transition-colors duration-500 py-10 px-20 flex`}
      >
        <div key={`text-${currentSlide.id}`} className="relative z-10 animate-banner ">
          <p className=" flex items-center gap-1 text-xs font-bold tracking-[0.25rem] ">
            {currentSlide.tag}{" "}
            <span className="w-8 h-[1.7px] bg-black inline-block"></span>
          </p>
          <h1 className="text-5xl font-extrabold leading-[1.15] w-80">
            {currentSlide.title}{" "}
            <span className="relative inline-block font-['Allura',cursive] text-6xl text-pink-500 ">
              {currentSlide.highlight}{" "}
              <svg
                className="absolute -bottom-1 left-0 w-full h-3 text-pink-500"
                viewBox="0 0 120 12"
                fill="none"
              >
                <path
                  d="M2 9C35 2 85 2 118 9"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <ul className="flex gap-3 mt-4">
            {currentSlide.categories.map((item, index) => (
              <li>
                <span>{item}</span>{" "}
                {index < currentSlide.categories.length - 1 && <span>|</span>}
              </li>
            ))}
          </ul>

          <Button
            className="mt-5 flex items-center gap-2 items-center text-white rounded-4xl px-4"
            varient="black"
            value={currentSlide.buttonText}
            icon={<FaArrowRight />}
          />
        </div>

        <div key={`img-${currentSlide.id}`} className=" w-[480px] absolute right-50  animate-banner rounded-2xl">
          <img
            src={currentSlide.image}
            alt={currentSlide.title}
            className="w-full h-full object-contain pointer-events-none"
          />
        </div>

        <div className="absolute right-18 flex items-center gap-1 ">
          <div className="flex flex-col items-center">
            <p className="font-['Great_Vibes',cursive] text-4xl font-bold w-24 leading-none text-center -rotate-6">
              Good Things Await
            </p>

            <svg
              className=" w-16 h-4  mt-1 -rotate-6 text-pink-500"
              viewBox="0 0 80 20"
              fill="none"
            >
              <path
                d="M5 6 Q 40 2, 75 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M15 13 Q 42 10, 68 14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <SlHeart className="-rotate-12 -mt-6 text-pink-500" size={24} />
        </div>
        <Button
          className="absolute left-5  text-white rounded-full py-2 px-2 top-1/2 -translate-y-1/2 z-20 "
          varient="black"
          onClick={handlePrev}
          icon={<FaChevronLeft />}
        />
        <Button
          className="absolute right-5 text-white rounded-full py-2 px-2 top-1/2 -translate-y-1/2 z-20 "
          varient="black"
          onClick={handleNext}
          icon={<FaChevronRight />}
        />
        <div className="absolute  bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {HeroBanner_Slide.map((item, index) => (
            <Button
              key={item.id}
              onClick={() => setActiveIndex(index)}
              className={`h-2 rounded-full transition-all cursor-pointer ${activeIndex === index ? "w-4 bg-black" : "w-2 bg-black/30"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
export default HeroBanner;
