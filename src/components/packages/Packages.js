"use client";

import React, { useState } from "react";
import {
  PackagesImg1,
  PackagesImg2,
  PackagesImg3,
  PackagesImg4,
  PackagesImg5,
  PackagesImg6,
} from "../../../public/images";
import PackageNavigation from "./components/PackagesNavigation";
import PackageImage from "./components/PackagesImage";
import PackagesBody from "./components/PackagesBody";

const tabClass = (isActive) =>
  `mx-2.5 cursor-pointer rounded-lg px-5 py-2.5 text-base/[normal] font-normal ${
    isActive ? "bg-gold-deep text-white" : "bg-[#f0f0f0] text-black"
  }`;

const Packages = () => {
  // State variables
  const [currentPackage, setCurrentPackage] = useState("Silver");
  const [activeHall, setActiveHall] = useState("Kulture I");

  const packageImages = {
    Silver: [PackagesImg1, PackagesImg2],
    Gold: [PackagesImg3, PackagesImg4],
    Platinum: [PackagesImg5, PackagesImg6],
    Wedding: [PackagesImg5, PackagesImg6],
  };

  // const handleNextPackage = () => {
  //   if (currentPackage === "Silver") setCurrentPackage("Gold");
  //   else if (currentPackage === "Gold") setCurrentPackage("Platinum");
  //   else if (currentPackage === "Platinum") setCurrentPackage("Wedding");
  // };
  const handleNextPackage = () => {
    if (currentPackage === "Silver") setCurrentPackage("Gold");
    else if (currentPackage === "Gold") setCurrentPackage("Platinum");
    else if (currentPackage === "Platinum") setCurrentPackage("Wedding");
  };

  const handlePrevPackage = () => {
    if (currentPackage === "Wedding") setCurrentPackage("Platinum");
    else if (currentPackage === "Platinum") setCurrentPackage("Gold");
    else if (currentPackage === "Gold") setCurrentPackage("Silver");
  };

  return (
    <section className="section-y bg-cream" id="packages">
      <div className="site-container relative flex flex-col items-center justify-center">
        <PackageImage
          className="self-end max-md:hidden"
          imageSrc={packageImages[currentPackage][0]}
        />

        <div className="absolute top-1/2 left-1/2 flex w-[563px] -translate-1/2 flex-col gap-6 bg-white p-10 max-md:static max-md:w-full max-md:translate-none max-md:px-4">
          <div className="flex flex-col items-center gap-4 self-stretch">
            <h2 className="text-center text-4xl/tight font-normal max-md:text-[2rem]/tight">
              Our Event Packages
            </h2>

            <p className="text-center text-base font-light max-md:text-sm/normal">
              We offer a variety of event packages which ranges from all-
              inclusive to ala carta for your event. We also have vendors
              available to serve in the event you may need any of their
              services, or you are welcome to provide your own vendors.
              <br /> <br />
              Choose a Package that suits your preference:
            </p>
          </div>

          <div className="mb-5 flex justify-center">
            <button
              className={tabClass(activeHall === "Kulture I")}
              onClick={() => setActiveHall("Kulture I")}
            >
              Packages for Kulture I
            </button>
            <button
              className={tabClass(activeHall === "Kulture II")}
              onClick={() => setActiveHall("Kulture II")}
            >
              Packages for Kulture II
            </button>
          </div>

          <div className="h-px w-full bg-ink"></div>

          <PackagesBody
            currentPackage={currentPackage}
            activeHall={activeHall}
          />

          <div className="h-px w-full bg-ink"></div>

          <div className="flex items-center justify-between self-stretch">
            <PackageNavigation
              currentPackage={currentPackage}
              handlePrevPackage={handlePrevPackage}
              handleNextPackage={handleNextPackage}
              activeHall={activeHall} // Pass activeHall to PackageNavigation
            />
          </div>
        </div>

        <PackageImage
          className="self-start max-md:hidden"
          imageSrc={packageImages[currentPackage][1]}
        />
      </div>
    </section>
  );
};

export default Packages;
