import React from "react";
import Image from "next/image";
import Link from "next/link";

const Team = ({ teamImages }) => {
  return (
    <section className="section-y bg-cream">
      <div className="site-container flex items-center justify-between gap-8 max-md:flex-col max-md:gap-18">
        <div className="flex h-[422px] flex-[1_0_0%] items-center justify-between gap-6 max-md:order-1 max-md:flex-col">
          <div className="flex flex-[1_0_0%] flex-col items-center gap-6 self-stretch">
            <Image src={teamImages[0]} alt="team" width={292} height={371} />
            <p className="text-center text-base font-light text-ink">
              KELSEY, EVENT PLANNER
            </p>
          </div>

          <div className="flex flex-[1_0_0%] flex-col items-center gap-6 self-stretch">
            <Image src={teamImages[1]} alt="team" width={292} height={371} />
            <p className="text-center text-base font-light text-ink">
              ASHLEY, EVENT PLANNER
            </p>
          </div>
        </div>

        <div className="relative z-10 flex flex-[1_0_0%] flex-col items-center gap-8 bg-white p-8 text-center">
          <h2 className="text-[2rem]/tight font-normal text-ink">Meet The Team</h2>
          <p className="mb-4 text-lg/normal font-light text-ink">
            Get to know the amazing team behind Kulture Events! Discover the
            dedicated professionals who work tirelessly to plan and execute
            unforgettable events. Meet the team and experience firsthand their
            passion, creativity, and expertise that make Kulture Events the
            go-to choice for all your event needs
          </p>

          <Link
            href="/about"
            className="absolute -bottom-[27px] flex w-[132px] items-center justify-center bg-ink p-4 text-sm/normal font-light text-white transition-colors duration-500 hover:border hover:border-ink hover:bg-cream hover:text-black"
          >
            About Us
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Team;
