
"use client"

import Image from "next/image";

import { MotionTransition } from "./transition-component";

export function Avatar() {
    return (
        <MotionTransition position="bottom" className="bottom-0 left-4 hidden md:inline-block md:absolute ">
            <Image src="/avatar-1.png" width="360" height="360" className="w-full h-full " alt="Particles " />
        </MotionTransition>
    )
}
