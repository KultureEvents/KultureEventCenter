import React from "react";
import { urlForImage } from "@/sanityClient/sanityImageUrl";

const HomeService = ({ title, homeServiceData }) => {
  return (
    <section className="section-y">
      <div className="site-container flex flex-col items-center justify-center gap-12">
        <h2 className="text-center text-4xl/tight font-normal text-ink">
          {title}
        </h2>
        <div className="flex snap-x snap-mandatory [scrollbar-width:none] items-center gap-4 self-stretch overflow-x-scroll">
          {homeServiceData.map((item, index) => (
            <ServiceItem key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceItem = ({ title, description, image }) => {
  const imageUrl = image ? urlForImage(image).url() : null;

  return (
    <div
      className="relative h-[650px] w-[400px] shrink-0 snap-center bg-cover bg-center bg-no-repeat max-md:h-[348px] max-md:w-[267px]"
      style={{ backgroundImage: imageUrl ? `url(${imageUrl})` : "none" }}
    >
      <div className="absolute right-[30px] bottom-14 flex w-[339px] flex-col items-start gap-[17px] p-4 max-md:right-0 max-md:bottom-4 max-md:w-full">
        <h3 className="text-[2rem]/tight font-normal text-white max-md:text-2xl/tight">
          {title}
        </h3>
        <p className="text-base font-light text-white max-md:text-sm/normal">
          {description}
        </p>
      </div>
    </div>
  );
};

export default HomeService;
