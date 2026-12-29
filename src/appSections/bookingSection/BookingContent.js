import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { bookingDetails } from "@/data/data";
import BookingForm from "@/components/bookingForm/BookingForm";
import {
  Bus1,
  Bus2,
  Chair1,
  Chair2,
  Carpet1,
  Carpet2,
} from "../../../public/images";

const addonImageClass = "size-full max-md:h-[146px] max-md:w-[150px]";

const BookingContent = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [isChecked, setIsChecked] = useState(false);
  const [totalFee, setTotalFee] = useState(0);

  const searchParams = useSearchParams();
  const selectedPackage = searchParams.get("package");
  const selectedHall = searchParams.get("hall");

  const [selectedBookingDetails, setSelectedBookingDetails] = useState(null);

  useEffect(() => {
    if (selectedHall && selectedPackage) {
      const hallDetails = bookingDetails[selectedHall];
      const packageDetails = hallDetails.find(
        (packageDetail) => packageDetail.name === selectedPackage
      );
      setSelectedBookingDetails(packageDetails);
      setTotalFee(Number(packageDetails.fee.replace(/[^\d.-]/g, "")));
    }
  }, [selectedHall, selectedPackage]);

  const handleAddonSelection = (addonKey, addonFee) => {
    let updatedAddons = [];
    let updatedTotalFee = totalFee;

    if (!selectedAddons.includes(addonKey)) {
      updatedAddons = [...selectedAddons, addonKey];
      updatedTotalFee += Number(addonFee.replace(/[^\d.-]/g, ""));
    } else {
      updatedAddons = selectedAddons.filter(
        (selected) => selected !== addonKey
      );
      updatedTotalFee -= Number(addonFee.replace(/[^\d.-]/g, ""));
    }

    setSelectedAddons(updatedAddons);
    setIsChecked(updatedAddons.length > 0);
    setTotalFee(updatedTotalFee);
  };

  if (!selectedBookingDetails) {
    return <p>Loading...</p>;
  }

  return (
    <section className="section-y bg-cream">
      <div className="site-container flex flex-col gap-16">
        <h2 className="text-center text-[40px]/tight font-semibold text-black max-md:text-[26px]/tight">
          Complete Your Booking
        </h2>

        <div className="grid grid-cols-[1.5fr_3fr] items-start justify-center gap-8 max-md:grid-cols-1">
          <div className="flex h-fit w-full flex-col gap-[18px] bg-white px-4 py-[30px] max-md:p-4">
            <div className="flex items-end justify-between gap-2">
              <h3 className="text-xl/tight font-bold max-md:text-lg/tight">
                {selectedBookingDetails.name} Package for {selectedHall}
              </h3>
              <p className="text-right text-xl/[23px] font-bold max-md:text-lg/[23px]">
                ${totalFee.toFixed(2)}
              </p>
            </div>

            <div
              className={`items-center gap-[18px] ${isChecked ? "grid" : "flex"}`}
            >
              {selectedAddons.length === 0
                ? selectedBookingDetails.images.map((image, index) => (
                    <Image
                      key={`default-${index}`}
                      src={image}
                      alt={`default-image-${index}`}
                      width={171}
                      height={146}
                    />
                  ))
                : selectedAddons.map((addonKey, index) => {
                    switch (addonKey) {
                      case "sprinterVan":
                        return (
                          <div
                            key={`addon-${index}`}
                            className="flex items-center justify-between"
                          >
                            <Image
                              src={Bus1}
                              alt="Sprinter Van"
                              width={171}
                              height={146}
                              className={addonImageClass}
                            />
                            <Image
                              src={Bus2}
                              alt="Sprinter Van"
                              width={171}
                              height={146}
                              className={addonImageClass}
                            />
                          </div>
                        );
                      case "throneChair":
                        return (
                          <div
                            key={`addon-${index}`}
                            className="flex items-center justify-between"
                          >
                            <Image
                              src={Chair1}
                              alt="Throne Chair"
                              width={171}
                              height={146}
                              className={addonImageClass}
                            />
                            <Image
                              src={Chair2}
                              alt="Throne Chair"
                              width={171}
                              height={146}
                              className={addonImageClass}
                            />
                          </div>
                        );
                      case "redCarpet":
                        return (
                          <div
                            key={`addon-${index}`}
                            className="flex items-center justify-between"
                          >
                            <Image
                              src={Carpet1}
                              alt="Red Carpet"
                              width={171}
                              height={146}
                              className={addonImageClass}
                            />
                            <Image
                              src={Carpet2}
                              alt="Red Carpet"
                              width={171}
                              height={146}
                              className={addonImageClass}
                            />
                          </div>
                        );
                      default:
                        return null;
                    }
                  })}
            </div>

            <div className="flex items-center justify-between gap-[18px]">
              <p
                onClick={() => setIsOpen((prev) => !prev)}
                className="cursor-pointer border-b border-[#aaa] text-base font-bold"
              >
                {isOpen ? "Proceed to booking" : " Customize your package"}
              </p>
              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                className="flex h-14 w-[125px] cursor-pointer items-center justify-center border border-ink px-2 py-4 text-[13.333px]/[normal] font-normal"
              >
                Select Add-Ons
              </button>
            </div>

            {isOpen && (
              <ul className="flex flex-col gap-[18px]">
                {selectedBookingDetails.addOn.map((detail, index) => (
                  <li
                    key={index}
                    className="flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center justify-center gap-2">
                      {detail.star}
                      <p className="text-base font-normal">{detail.text}</p>
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      <p className="text-right text-base font-bold">
                        {detail.fee}
                      </p>
                      <input
                        type="checkbox"
                        onChange={() =>
                          handleAddonSelection(detail.key, detail.fee)
                        }
                        checked={selectedAddons.includes(detail.key)}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <BookingForm
            selectedHall={selectedHall}
            selectedPackage={selectedBookingDetails.name}
            packageFee={totalFee}
            selectedAddons={selectedAddons}
          />
        </div>
      </div>
    </section>
  );
};

export default BookingContent;
