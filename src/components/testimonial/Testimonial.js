"use client";
import React, { useState } from "react";
import { Quote, Arrow1, Arrow2 } from "../../../public/svg";

const testimonials = [
  {
    quote:
      "The place is beautiful, spacious, and it’s already setup in such a way that you don’t have to do too much. I highly recommend this place and will book again.",
    name: "Kevin",
  },

  {
    quote:
      "The venue is beautiful and the staff is amazing. I would definitely recommend this venue to anyone looking for a place to host an event. I will definitely be booking again.",

    name: "John",
  },

  {
    quote:
      "it was a great experience. The staff was very helpful and the venue was beautiful. I would definitely recommend this place to anyone looking for a venue to host an event. I will definitely be booking again.",

    name: "Sarah",
  },

  {
    quote:
      "I love this place! The staff is amazing and the venue is beautiful. I would definitely recommend this place to anyone looking for a venue to host an event. I will definitely be booking again.",

    name: "Allie",
  },
];

const Testimonial = () => {
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prevIndex) =>
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const currentTestimonial = testimonials[currentTestimonialIndex];

  return (
    <section className="section-y max-md:bg-cream">
      <div className="site-container flex max-w-[800px] flex-col items-center gap-14 max-md:rounded-[5px] max-md:bg-white max-md:p-4">
        <div className="flex flex-col items-center gap-6">
          <Quote className="h-[46px] w-[54px]" />
          <p className="text-center font-serif text-4xl/tight font-normal text-ink max-md:text-lg/tight">
            {currentTestimonial.quote}
          </p>
        </div>

        <h3 className="text-center text-xl/normal font-light text-ink uppercase max-md:text-base/normal">
          {currentTestimonial.name}
        </h3>

        <div className="flex w-max cursor-pointer items-center justify-center gap-8">
          <Arrow1 className="w-12" onClick={prevTestimonial} />
          <Arrow2 className="w-12" onClick={nextTestimonial} />
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
