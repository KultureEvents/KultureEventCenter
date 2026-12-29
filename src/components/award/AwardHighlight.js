import React from "react";
import Image from "next/image";
import { AwardShowcase } from "../../../public/images";

const AwardHighlight = () => {
  return (
    <section className="section-y bg-cream" aria-labelledby="award-heading">
      <div className="site-container flex items-center justify-center gap-12 py-8 max-md:flex-col max-md:gap-8 max-md:text-center">
        <figure className="flex flex-[0_1_400px] justify-center max-md:w-full max-md:flex-none">
          <Image
            src={AwardShowcase}
            alt="Kulture Event Center — ranked number one event venue in Marietta, Georgia 2025"
            width={640}
            height={480}
            className="h-auto w-full max-w-[400px] rounded object-contain max-md:max-w-full"
            priority={false}
          />
        </figure>

        <div className="flex max-w-[560px] flex-[1_1_480px] flex-col items-start gap-4 max-md:max-w-full max-md:items-center">
          <p className="text-sm/normal font-normal tracking-[0.14em] text-muted uppercase">Recognition</p>
          <h2 
            id="award-heading"
            className="text-[clamp(2rem,4vw,2.75rem)]/[1.2] font-normal text-ink"
          >
            Voted Best Venue in Marietta
          </h2>
          <p className="-mt-1 font-serif text-[clamp(1.5rem,3vw,2rem)]/[1.2] font-normal text-gold">2025</p>
          <p className="mt-2 text-base/[1.6] font-light text-charcoal">
            Thank you to our community for recognizing Kulture Event Center as
            Marietta&apos;s premier event venue. We are honored by this award and
            remain committed to exceptional service and unforgettable
            celebrations.
          </p>
          <p className="mt-2 w-full border-t border-line pt-4 text-sm/normal font-normal tracking-[0.04em] text-muted">
            Best of Marietta · Event Venue · Google Reviews
          </p>
        </div>
      </div>
    </section>
  );
};

export default AwardHighlight;
