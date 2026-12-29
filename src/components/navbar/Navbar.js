"use client";

import Link from "next/link";
import React, { useState } from "react";

import { NavLinks } from "@/data/data";
import SocialLinks from "@/components/socialLinks/SocialLinks";
import { LongArr, Logo, Close, Open } from "../../../public/svg";

const Navbar = () => {
  const [showLinks, setShowLinks] = useState(false);

  const handleNavMenuClose = () => {
    setShowLinks(false);
  };

  const handleNavMenuOpen = () => {
    setShowLinks(true);
  };

  const handleNavLinkClose = () => {
    setShowLinks(false);
  };

  return (
    <div className="sticky top-0 z-100">
      <div className="flex w-full items-center justify-center bg-ink-deep px-8 py-4 max-md:hidden">
        <div className="mx-auto flex w-[calc(100%-2rem)] max-w-[1350px] items-center justify-between">
          <div>
            <SocialLinks
              className="flex items-center justify-center"
              linkClassName="hover:bg-[#565656]/40"
            />
          </div>
          <Link
            href="/schedule-meeting"
            className="group flex items-center justify-center gap-6"
          >
            <p className="text-base font-light text-cream">Schedule a Tour</p>
            <LongArr className="w-16 stroke-cream stroke-1 group-hover:translate-x-[5%]" />
          </Link>
        </div>
      </div>

      <header className="sticky top-0 z-100 bg-white">
        <nav className="site-container flex items-center justify-between py-2.5 max-[768px]:p-[5px]">
          <Link href="/" className="z-1000">
            <Logo className="h-[66.746px] w-[86px] shrink-0" />
          </Link>

          <div
            className={`max-md:fixed max-md:left-0 max-md:flex max-md:w-full max-md:flex-col max-md:items-center max-md:justify-center max-md:bg-white max-md:transition-[height,bottom] max-md:duration-500 max-md:ease-in-out ${
              showLinks
                ? "max-md:bottom-0 max-md:h-screen"
                : "max-md:bottom-[-100%] max-md:h-0"
            }`}
          >
            <div
              className="absolute top-[10%] right-[10%] cursor-pointer md:hidden"
              onClick={handleNavMenuClose}
            >
              <Close />
            </div>

            <div className="inline-flex flex-col items-center justify-center md:hidden">
              <p className="text-center font-serif text-[2rem]/tight font-semibold text-ink">
                Menu
              </p>
              <span className="my-8 h-0.5 w-[238px] bg-ink"></span>
            </div>

            <ul className="flex items-center gap-12 max-md:flex-col max-md:gap-8 max-md:text-center">
              {NavLinks.map((link) => {
                const { id, title, url } = link;
                return (
                  <li key={id}>
                    <Link
                      href={url}
                      className="text-sm/normal font-light text-ink uppercase transition-colors duration-500 hover:text-subtle max-md:text-base"
                      onClick={handleNavLinkClose}
                    >
                      {title}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="my-8 md:hidden">
              <SocialLinks
                className="flex items-center justify-center"
                linkClassName="hover:bg-[#565656]/20"
                iconClassName="size-[17px] [&_path]:fill-ink"
              />
            </div>

            <Link
              href="/schedule-meeting"
              className="flex w-fit items-center justify-center bg-ink-deep p-4 text-center text-sm/normal font-light text-white transition-colors duration-500 hover:border hover:border-ink-deep hover:bg-transparent hover:text-ink-deep md:hidden"
            >
              Schedule a Tour
            </Link>
          </div>

          <div
            className="cursor-pointer md:invisible"
            onClick={handleNavMenuOpen}
          >
            <Open className="size-6" />
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
