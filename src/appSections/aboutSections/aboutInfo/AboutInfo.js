import React from "react";
import Image from "next/image";
import { aboutInfo1 } from "../../../../public/images";
import { Arrow2 } from "../../../../public/svg";

const AboutInfo = () => {
  return (
    <section className="section-y">
      <div className="site-container flex items-start gap-16 px-24 max-md:flex-col max-md:px-4">
        <div className="flex flex-[1_0_0%] flex-col items-start gap-10">
          <Image src={aboutInfo1} alt="about info" width={592} height={680} />

          <div className="flex w-[400px] items-end max-md:w-full">
            <p className="font-serif text-4xl/tight font-normal text-ink-soft max-md:text-[28px]/tight">
              Do We Sound Like The Perfect Match For You Events? Inquire Here
            </p>

            <span>
              <Arrow2 className="w-12" />
            </span>
          </div>
        </div>

        <div className="flex flex-[1_0_0%] flex-col items-start gap-10">
          <div className="flex w-[400px] items-end max-md:order-1 max-md:w-full">
            <p className="font-serif text-4xl/tight font-normal text-ink-soft max-md:text-[28px]/tight">Learn More About Our Services And How We Can Work Together</p>

            <span>
              <Arrow2 className="w-12" />
            </span>
          </div>

          <Image src={aboutInfo1} alt="about info" width={592} height={680} />
        </div>
      </div>
    </section>
  );
};

export default AboutInfo;
