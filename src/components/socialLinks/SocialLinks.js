import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Tiktok, YouTube } from "../../../public/svg";

const socials = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/kultureeventsatl?igsh=MWM0bXgxanU3OWpteg%3D%3D&utm_source=qr",
    Icon: Instagram,
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@kultureeventsatl?_t=8lqnrFfsuUw&_r=1",
    Icon: Tiktok,
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/kultureeventsatl?mibextid=LQQJ4d",
    Icon: Facebook,
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@kultureeventsatl?si=G8ys3N2OXLI4p6Vd",
    Icon: YouTube,
  },
];

const SocialLinks = ({
  className = "",
  linkClassName = "",
  iconClassName = "",
}) => (
  <ul className={className}>
    {socials.map(({ name, url, Icon }) => (
      <li key={name}>
        <Link
          href={url}
          target="_blank"
          aria-label={name}
          className={`flex items-center justify-center rounded-full p-2.5 text-white transition-colors duration-500 ${linkClassName}`}
        >
          <Icon className={iconClassName} />
        </Link>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
