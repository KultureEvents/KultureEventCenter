import React from "react";
import Link from "next/link";
import SocialLinks from "@/components/socialLinks/SocialLinks";
import { Logo } from "../../../public/svg";
import { client } from "@/sanityClient/sanity";

export const getFooterImages = async () => {
  try {
    const groqQuery = `*[_type == "footer"]{
      "Title": "Footer Images",
      "footerImages": footerImages[].asset->url
    }`;

    const data = await client.fetch(groqQuery);

    return data;
  } catch (error) {
    console.error("Error fetching footer images:", error.message);
    return null;
  }
};

const Footer = async () => {
  const footerImages = await getFooterImages();
  const carouselItems = footerImages[0]?.footerImages;
  return (
    <footer className="pt-16 pb-12">
      <div>
        <div className="site-container flex flex-col items-center justify-center">
          <Logo className="h-[104px] w-[134px]" />
          <h3 className="text-center text-[2rem]/tight font-normal tracking-[9.72px] text-ink uppercase max-md:text-2xl/tight max-md:tracking-[6.72px]">
            Kulture Events
          </h3>
        </div>

        <div className="mt-32 mb-16 flex snap-x snap-mandatory overflow-x-auto [&::-webkit-scrollbar]:hidden">
          {[...Array(13)].map((_, index) => (
            <span
              key={index}
              className="mr-2.5 h-[400px] w-[280px] shrink-0 snap-center rounded-[5px] bg-[#ccc] bg-cover bg-center bg-no-repeat"
              style={{
                backgroundImage: `url(${carouselItems[index]})`,
              }}
            ></span>
          ))}
        </div>

        <div className="site-container flex justify-between gap-8 max-md:flex-col max-md:items-center">
          <SocialLinks
            className="flex"
            linkClassName="hover:bg-[#565656]/20"
            iconClassName="size-[18px] [&_path]:fill-ink"
          />

          <div className="flex items-center justify-between gap-[200px] max-md:gap-8">
            <small className="text-base font-light max-md:text-center max-md:text-xs/normal text-ink-soft">
              © KULTURE EVENTS {new Date().getFullYear()}
            </small>

            <Link
              href="/"
              className="text-base font-light max-md:text-center max-md:text-xs/normal text-ink-soft hover:underline"
            >
              PRIVACY POLICY & TERMS
            </Link>
          </div>

          <Link
            href="https://www.radiksez.com/"
            className="text-base font-light max-md:text-center max-md:text-xs/normal text-[#236f5e] underline"
            target="_blank"
          >
            DESIGN INSPIRED BY RADIKSEZ
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
