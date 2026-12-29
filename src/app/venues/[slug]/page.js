import React from "react";
import { notFound } from "next/navigation";

import CTA from "@/components/cta/CTA";
import Image from "next/image";

import PageBanner from "@/components/pageBanner/PageBanner";
import { ArrowCircle } from "../../../../public/svg";
import { client } from "@/sanityClient/sanity";
import { urlForImage } from "@/sanityClient/sanityImageUrl";

export const revalidate = 10; // revalidate at most 10 seconds

const getSingleVenueData = async (slug) => {
  const query = `*[_type =='event' && slug.current == $slug]{
    "currentSlug": slug.current,
    _id,
    title,
    slug,
    subtitle,
    floorPlanInfo,
    floorPlanImage,
    images[]{
      asset->{
        url
      }
    }
  }[0]`;

  const data = await client.fetch(query, { slug });

  if (!data) return null;

  // Extracting URLs from the 'images' array
  const imageUrls = (data.images ?? []).map((image) => image.asset.url);

  // Replace the 'images' array with the extracted URLs
  const updatedData = {
    ...data,
    images: imageUrls,
  };

  return updatedData;
};

const SingleEventHall = async ({ params }) => {
  const { slug } = await params;
  const data = await getSingleVenueData(slug);

  if (!data) notFound();

  const hallNumber = slug === "kulture-event-hall-I" ? "I" : "II";

  const { title, subtitle, floorPlanInfo, floorPlanImage, images } = data;
  const imageUrl = urlForImage(floorPlanImage).url();

  return (
    <>
      <PageBanner
        backgroundImage="/images/single-banner.png"
        title={`KULTURE EVENT ${hallNumber}`}
      />

      <section className="section-y">
        <div className="mx-auto flex w-[1000px] flex-col items-center gap-6 max-lg:w-full max-lg:px-4">
          <h2 className="text-center text-[40px]/tight font-bold text-ink">
            {title}
          </h2>
          <p className="text-center text-base font-light text-ink">{subtitle}</p>
          <p className="w-[15%] text-center text-base font-bold text-ink">
            {floorPlanInfo}
          </p>

          <div className="flex flex-col items-center gap-2">
            <p className="text-center text-base font-light text-ink">
              View Our Floor Plans Below
            </p>
            <ArrowCircle className="size-6 cursor-pointer text-ink" />
          </div>
        </div>
      </section>

      <section className="section-y" id="floorPlan">
        <div className="site-container flex flex-col items-center gap-16">
          <h2 className="text-center text-4xl/tight font-normal text-ink max-lg:text-[2rem]/tight">
            Kulture {hallNumber} Floor Plan
          </h2>
          <Image src={imageUrl} alt="floor plan" width={1248} height={267} />
        </div>
      </section>

      <section className="section-y">
        <div className="site-container flex flex-col gap-8">
          <h2 className="text-center text-4xl/tight font-normal text-ink max-lg:text-[2rem]/tight">
            Take A Virtual Tour Of Kulture Event Center {hallNumber}
          </h2>

          {/* <div>
            <iframe
              width="1200"
              height="500"
              src={youtubeVideo}
              title="Take A Virtual Tour Of Kulture Event Center"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </div> */}
        </div>
      </section>

      <section className="section-y">
        <div className="site-container grid grid-cols-2 items-center gap-4 max-[768px]:grid-cols-1 max-[768px]:gap-2">
          {images.slice(0, 8).map((src, index) => (
            <Image
              key={index}
              src={src}
              alt={`single event hall ${index + 1}`}
              width={680}
              height={488}
            />
          ))}

          <div className="col-span-2 grid grid-cols-3 items-center gap-4 max-[768px]:col-span-1 max-[768px]:grid-cols-2 max-[768px]:gap-2">
            {images.slice(8).map((src, index) => (
              <Image
                key={index}
                src={src}
                alt={`single event hall ${index + 9}`}
                width={448}
                height={488}
              />
            ))}
          </div>
        </div>
      </section>

      <CTA
        className="w-[146px]"
        title={"Book A Free Consultation With Us"}
        subText={
          "  Ready to get started on your next project? Book a free consultation with our experienced team today and take the first step towards achieving your goals. Don't wait, schedule your consultation now!"
        }
        linkText={"Contact Us"}
        link={"/contact-us"}
      />
    </>
  );
};

export default SingleEventHall;
