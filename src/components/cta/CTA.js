import React from "react";
import Link from "next/link";

const CTA = ({ title, subText, linkText, link, className }) => {
  return (
    <section className="flex h-[700px] items-center justify-center bg-[url('/images/bg.png')] bg-cover bg-center bg-no-repeat pt-16 pb-12 max-md:h-[600px] max-md:px-4 max-md:py-12">
      <div className="relative mx-auto flex h-[430px] w-[726px] flex-col items-center justify-center gap-8 rounded-lg bg-white p-12 text-center max-md:h-[391px] max-md:w-full max-md:px-4">
        <p className="text-lg/normal font-light text-ink-soft max-md:text-base/normal">LET'S GET STARTED</p>
        <h2 className="max-w-[383px] text-4xl/tight font-normal text-ink-soft max-md:text-[2rem]/tight">{title}</h2>
        <p className="text-base font-light text-ink-soft max-md:text-sm/normal">{subText}</p>

        <Link
          href={link}
          className={`flex items-center justify-center bg-cream p-4 text-center text-sm/normal font-light text-ink-deep max-md:absolute max-md:-bottom-[22px] ${className ?? ""}`}
        >
          {linkText}
        </Link>
      </div>
    </section>
  );
};

export default CTA;
