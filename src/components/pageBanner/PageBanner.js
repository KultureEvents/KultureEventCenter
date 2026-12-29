import React from "react";

const PageBanner = ({ backgroundImage, title }) => {
  return (
    <section
      className="flex h-[435px] items-center justify-center bg-cover bg-center bg-no-repeat max-md:h-[224px]"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <h2 className="text-center text-[56px]/tight font-normal tracking-[14px] text-cream max-md:text-2xl/tight max-md:tracking-[6px]">
        {title}
      </h2>
    </section>
  );
};

export default PageBanner;
