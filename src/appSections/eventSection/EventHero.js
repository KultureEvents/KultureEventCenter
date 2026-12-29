import React from "react";
import Link from "next/link";

const venueBackground = {
  "kulture-event-hall-I": "bg-ink-deep bg-[url('/images/eventHero1.jpg')]",
  "kulture-event-hall-II": "bg-[url('/images/eventHero2.png')]",
};

const EventHero = ({ venuesData }) => {
  return (
    <section className="section-y flex flex-col items-center justify-center bg-cream">
      <div className="site-container flex items-center gap-8 max-md:flex-col">
        {venuesData.map((venue) => (
          <div
            key={venue._id}
            className={`relative size-[608px] bg-cover bg-center bg-no-repeat max-md:h-[400px] max-md:w-full ${
              venueBackground[venue.slug?.current] ?? ""
            }`}
          >
            <div className="absolute top-[125px] right-[55px] flex w-[497px] flex-col items-start gap-[17px] max-md:top-[99px] max-md:left-[35px] max-md:w-[90%]">
              <h3 className="text-[2rem]/tight font-normal text-white max-md:text-[26px]/tight">
                {venue.title}
              </h3>
              <Link
                href={`/venues/${venue.slug?.current}`}
                className="flex w-[146px] items-center justify-center bg-cream p-4 text-center text-sm/normal font-light text-ink-deep"
              >
                View Here
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="flex w-[842px] -translate-y-[30%] flex-col items-center gap-6 bg-white p-10 max-md:w-full max-md:translate-y-0 max-md:px-4 max-md:py-14">
        <h3 className="text-center text-4xl/tight font-normal text-ink">
          Our Venue
        </h3>
        <p className="text-center text-base font-light text-ink">
          Our events center offers you two fantastic options to choose from,
          making sure that you have the perfect venue for your next event.
          Whether you're looking for a large space to accommodate a big
          gathering or a smaller, more intimate setting, we've got you covered.
          Our <span className="font-bold">"Kulture Event I"</span> is the perfect choice for those
          looking to host a grand celebration, while our{" "}
          <span className="font-bold">"Kulture Event II"</span> offers a cozy and intimate space for
          more low-key events. Choose us and make your next event unforgettable!
        </p>
        <div className="flex items-start justify-center gap-4 max-md:flex-col">
          <p className="text-center text-base font-normal text-ink">
            Kulture Event I: <br /> <span className="text-xl/6 font-bold">4250 SQ Ft</span>
          </p>
          <p className="text-center text-base font-normal text-ink">
            Kulture Event II: <br /> <span className="text-xl/6 font-bold">2650 SQ Ft</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default EventHero;
