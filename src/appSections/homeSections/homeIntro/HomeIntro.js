"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const HomeIntro = ({ homeIntroImages }) => {
  const scrollToSection = () => {
    const section = document.getElementById("packages");
    const offsetTop = section.offsetTop;
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    });
  };

  return (
    <section className="section-y bg-cream">
      <div className="site-container flex items-center justify-center gap-10 max-md:flex-col max-md:gap-8">
        <div className="max-md:hidden">
          <Image
            src={homeIntroImages[0]}
            alt="home intro 1"
            width={316}
            height={472}
          />
        </div>

        <div className="flex w-[536px] flex-col items-center gap-8 text-center max-md:w-full">
          <p className="text-sm/normal font-light tracking-[2px] text-ink uppercase">
            Welcome to Kulture Event Center
          </p>

          <h3 className="text-[40px]/tight font-normal text-ink">
            Unforgettable Events at - Atlanta's Premier Venue
          </h3>

          <p className="text-base font-light text-ink">
            Kulture Event Center is metro Atlanta‘s premier event venue, we have
            developed a well-earned reputation for outstanding event planning
            expertise, impeccable service, and warm hospitality. We are
            committed to providing you and your guests with exceptional service
            and memorable experiences.
          </p>

          <div className="flex items-center gap-10 max-md:gap-8">
            <button
              type="button"
              className="flex w-[166px] items-center justify-center border p-4 text-sm/normal font-light max-md:w-[149px] cursor-pointer border-ink bg-ink text-white transition-colors duration-500 hover:border-charcoal hover:bg-transparent hover:text-ink"
              onClick={scrollToSection}
            >
              View Our Packages
            </button>
            <Link
              href="/venues"
              className="flex w-[166px] items-center justify-center border p-4 text-sm/normal font-light max-md:w-[149px] border-ink-soft text-ink"
            >
              View Our Venues
            </Link>
          </div>
        </div>

        <div className="max-md:hidden">
          <Image
            src={homeIntroImages[1]}
            alt="home intro 1"
            width={316}
            height={470}
          />
        </div>
      </div>
    </section>
  );
};

export default HomeIntro;
