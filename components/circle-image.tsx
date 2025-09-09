"use client";

import Image from 'next/image'

const CircleImage = () => {
    return (
        <div className="hidden md:inline-block md:absolute bottom-3 right-2 opacity-80">
            <Image 
                src="/circles.png" 
                width="110" 
                height="110" 
                className="w-full h-full" 
                alt="Particles" 
            />
        </div>
    );
}

export default CircleImage;
