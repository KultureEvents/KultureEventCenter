// PackageNavigation.js
import React from "react";
import Link from "next/link";
import { Arrow1, Arrow2 } from "../../../../public/svg";

const PackageNavigation = ({
  currentPackage,
  handlePrevPackage,
  handleNextPackage,
  activeHall, // Accept activeHall as a prop
}) => {
  return (
    <>
      <Link
        href={{
          pathname: "/bookings",
          query: { hall: activeHall, package: currentPackage },
        }}
        className="flex w-[146px] items-center justify-center bg-ink p-4 text-center text-sm/normal font-light text-cream"
      >
        Book Now
      </Link>
      <div className="flex items-center gap-2">
        {/* Previous button */}
        {currentPackage !== "Silver" && (
          <button
            onClick={handlePrevPackage}
            className="flex cursor-pointer items-center gap-2"
          >
            <Arrow1 className="size-[13.333px]" />
            <span className="text-base font-semibold text-ink underline max-md:text-sm/normal max-md:font-normal">
              Prev
            </span>
          </button>
        )}

        {/* Next button */}
        {currentPackage !== "Wedding" && (
          <button
            onClick={handleNextPackage}
            className="flex cursor-pointer items-center gap-2"
          >
            <span className="text-base font-semibold text-ink underline max-md:text-sm/normal max-md:font-normal">
              Next
            </span>
            <Arrow2 className="size-[13.333px]" />
          </button>
        )}
      </div>
    </>
  );
};

export default PackageNavigation;
