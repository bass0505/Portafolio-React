"use client";

import TransitionPage from "@/components/transition-page";
import { habilidades } from "@/data"; 

const SkillsPage = () => {
  return (
    <>
      <TransitionPage />
      <div className="relative flex flex-col justify-center min-h-screen px-4 py-10 md:px-20 bg-darkBg overflow-hidden">

        {/* Imagen de fondo */}
        <div
          className="absolute opacity-15 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: "url('/home-4.png')",
            width: '100%',
            height: '100%',
            top: 0,
            left: 0,
          }}
        ></div>

        <h1 className="relative text-2xl leading-tight text-center md:text-4xl md:mb-10 text-white z-10">
          Habilidades Aprendidas
        </h1>

        <div className="relative flex flex-col gap-6 z-10 md:gap-8">
          {habilidades.map(({ id, name, description }) => (
            <div
              key={id}
              className="flex flex-col p-4 md:p-6 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-300"
            >
              <h3 className="font-bold text-lg md:text-xl text-white mb-2">{name}</h3>
              <p className="text-white/90 text-sm md:text-base leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SkillsPage;
