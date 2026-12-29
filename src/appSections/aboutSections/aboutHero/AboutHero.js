import React from "react";
import Image from "next/image";
import { urlForImage } from "@/sanityClient/sanityImageUrl";
import { PortableText } from "@portabletext/react";

const AboutHero = ({ aboutData }) => {
  const imageUrl = urlForImage(aboutData[0].image).url();

  return (
    <section className="section-y">
      <div className="site-container flex items-center justify-center gap-8 max-md:flex-col">
        <div className="flex flex-[1_0_0%] flex-col items-start gap-8 max-md:items-center max-md:text-center [&_p]:pr-8 [&_p]:text-base [&_p]:font-light [&_p]:text-ink max-md:[&_p]:pr-0">
          <h2 className="text-[64px]/tight font-normal text-ink max-md:text-[40px]/tight">
            {aboutData[0].title}
          </h2>
          <PortableText value={aboutData[0].content} />
        </div>

        <figure>
          <Image src={imageUrl} alt="about us" width={608} height={568} />
        </figure>
      </div>
    </section>
  );
};

export default AboutHero;
