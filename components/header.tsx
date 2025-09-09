"use client"

import { socialNetworks } from "@/data";
import Link from "next/link";
import { MotionTransition } from "./transition-component";

const Header = () => {
    return (
        <MotionTransition position="bottom" className="absolute z-40 w-full top-5 md:top-10">
  <header>
    <div className="container flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto px-4">
      <Link href='/'>
        <h1 className="absolute left-5 text-3xl font-bold text-center md:text-left">
          Bash<span className="text-secondary">Dev</span>
        </h1>
      </Link>
      <div className="flex items-center justify-center gap-5 mt-2 md:mt-0">
        {socialNetworks.map(({ logo, src, id }) => (
          <Link
            key={id}
            href={src}
            target="_blank"
            className="transition-all duration-300 hover:text-secondary"
          >
            {logo}
          </Link>
        ))}
      </div>
    </div>
  </header>
</MotionTransition>
    );
}

export default Header;