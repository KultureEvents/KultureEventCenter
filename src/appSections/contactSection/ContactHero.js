import React from "react";
import { contactHeroImg } from "../../../public/images";
import Image from "next/image";
import { Mail, Phone } from "../../../public/svg";

const ContactHero = () => {
  return (
    <section className="section-y">
      <div className="site-container grid grid-cols-[repeat(2,minmax(280px,1fr))] items-center gap-12 max-[993px]:grid-cols-1 max-[993px]:gap-10">
        <div className="flex flex-col items-start gap-8 max-[993px]:items-center max-[993px]:text-center">
          <h2 className="text-[clamp(2.5rem,5vw,4rem)]/tight font-normal text-ink">
            Contact Us
          </h2>

          <div className="flex w-full flex-col gap-8 text-base font-light text-ink">
            <p>
              <strong>ADDRESS:</strong>
              <br />
              2932 Canton Road Marietta, Georgia 30066
            </p>

            <div>
              <strong className="mb-3 block font-semibold">
                CONTACT INFORMATION:
              </strong>
              <ul className="flex flex-col gap-3">
                <li className="flex items-center gap-3 max-[993px]:justify-center">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center text-gold"
                    aria-hidden="true"
                  >
                    <Mail className="size-5" />
                  </span>
                  <a
                    href="mailto:info@kultureevents.com"
                    className="text-inherit transition-colors duration-200 hover:text-gold"
                  >
                    Mail: info@kultureevents.com
                  </a>
                </li>
                <li className="flex items-center gap-3 max-[993px]:justify-center">
                  <span
                    className="flex size-8 shrink-0 items-center justify-center text-gold"
                    aria-hidden="true"
                  >
                    <Phone className="size-5" />
                  </span>
                  <a
                    href="tel:+14702577997"
                    className="text-inherit transition-colors duration-200 hover:text-gold"
                  >
                    Tel: 470-257-7997
                  </a>
                </li>
              </ul>
            </div>

            <p>
              <strong>BUSINESS HOURS:</strong>
              <br />
              Monday-Sunday 9AM-12AM
            </p>
          </div>
        </div>

        <figure className="flex w-full justify-end max-[993px]:justify-center">
          <Image
            src={contactHeroImg}
            alt="Kulture Event Center venue interior"
            width={608}
            height={568}
            className="h-auto w-full max-w-[608px]"
            priority
          />
        </figure>
      </div>
    </section>
  );
};

export default ContactHero;
