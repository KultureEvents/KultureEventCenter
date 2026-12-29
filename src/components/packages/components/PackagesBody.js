import React from "react";
import { packageDetails } from "@/data/data";

const titleGradient = {
  Silver: "text-gradient-silver",
  Gold: "text-gradient-gold",
  Platinum: "text-gradient-platinum",
};

const PackagesBody = ({ currentPackage, activeHall }) => {
  const { details, price } = packageDetails[activeHall][currentPackage];

  return (
    <div className="flex flex-[1_0_0%] flex-col items-start gap-4">
      <h3
        className={`text-[26px]/tight font-bold max-md:text-2xl/tight ${
          titleGradient[currentPackage] ?? ""
        }`}
      >
        {currentPackage} Package for {activeHall}
      </h3>

      <div className="flex items-end justify-between gap-6 self-stretch max-md:flex-col">
        <ul className="flex flex-col items-start justify-center gap-2 self-stretch">
          {details.map((detail, index) => (
            <li key={index} className="flex items-center justify-center gap-2">
              {detail.icon}
              <span className="text-base font-light max-md:text-sm/normal">
                {detail.text}
              </span>
            </li>
          ))}
        </ul>

        <div>
          <p className="text-gradient-silver text-right text-base font-normal">
            Package Fee:
          </p>
          <span className="text-gradient-silver text-2xl/normal font-bold">
            {price}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PackagesBody;
