"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

const buttonClass =
  "flex w-[151px] items-center justify-center border border-cream p-4 text-center text-sm/normal font-light text-cream transition-colors duration-500 hover:bg-cream hover:text-ink";

const HomeHero = ({ slides }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const handleDotClick = (index) => {
    setActiveSlide(index);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prevSlide) =>
        prevSlide === slides.length - 1 ? 0 : prevSlide + 1
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]); // Only re-run the effect if slides.length changes

  const scrollToSection = () => {
    const section = document.getElementById("packages");
    const offsetTop = section.offsetTop;
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  };

  return (
    <section
      className="flex h-[750px] flex-col items-center justify-center bg-cover bg-center bg-no-repeat transition-[background-image] duration-500 ease-in-out max-md:h-screen"
      style={{ backgroundImage: `url(${slides[activeSlide]})` }}
    >
      <div className="flex w-[875px] flex-col items-center gap-12 px-14 max-md:w-full max-md:p-2.5">
        <div className="flex flex-col items-center gap-6 self-stretch">
          <h1 className="text-center text-7xl/tight font-normal text-cream max-md:text-4xl/tight">
            Atlanta's Premier Venue
          </h1>

          <p className="text-center text-base font-normal text-cream">
            Kulture Event Center is metro Atlanta‘s premier event venue, we have
            developed a well-earned reputation for outstanding event planning
            expertise, impeccable service, and warm hospitality. We are
            committed to providing you and your guests with exceptional service
            and memorable experiences.
          </p>

          <div className="flex items-center justify-center gap-6">
            <Link href="/about" className={buttonClass}>
              Learn More
            </Link>
            <button
              type="button"
              className={buttonClass}
              onClick={scrollToSection}
            >
              Book Now
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-[5px]">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`size-2.5 cursor-pointer rounded-full ${
                activeSlide === index ? "bg-cream" : "border border-cream"
              }`}
              onClick={() => handleDotClick(index)}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
