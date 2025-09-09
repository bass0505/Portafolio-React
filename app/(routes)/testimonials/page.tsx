"use client";


import TransitionPage from "@/components/transition-page";
import { habilidades } from "@/data"; 
const SkillsPage = () => {
  return (
    <>
      <TransitionPage />
      <div className="flex flex-col justify-center min-h-screen px-4 md:px-20 py-10 bg-darkBg">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 bg-contain top-10 left-80 w-[1000px] h-[1000px] md:w-[1200px] md:h-[1200px]"
          style={{ backgroundImage: "url('/home-4.png')" }}
        ></div>
   
        <h1 className="text-2xl leading-tight text-center md:text-4xl md:mb-10 text-white">
          Habilidades Aprendidas
        </h1>

        <div className="flex flex-col gap-6">
          {habilidades.map(({ id, name, description }) => (
            <div
              key={id}
              className="flex flex-col p-6 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-500 rounded-3xl shadow-xl hover:scale-105 hover:shadow-2xl transition-transform duration-300"
            >
              <h3 className="font-bold text-xl text-white mb-2">{name}</h3>
              <p className="text-white/90 text-sm md:text-base leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default SkillsPage;
