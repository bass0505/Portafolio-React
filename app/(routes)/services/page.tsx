import AvatarServices from "@/components/avatar-services";
import CircleImage from "@/components/circle-image";
import SliderServices from "@/components/slider-services";
import TransitionPage from "@/components/transition-page";

const ServicesPage = () => {
  return (
    <>
      <TransitionPage />
      <CircleImage />
      <AvatarServices />

      <div className="flex flex-col items-center justify-center max-w-6xl gap-12 px-4 py-12 mx-auto md:grid md:grid-cols-2 md:gap-16">
        {/* Texto */}
        <div className="w-full text-center md:text-left md:max-w-[500px]">
          <h1 className="text-2xl leading-snug md:text-4xl md:mb-5">
            Mis{" "}
            <span className="font-bold text-secondary">
              servicios y conocimientos.
            </span>
          </h1>
          <p className="mb-6 text-sm text-gray-300 sm:text-base md:text-lg">
            Como Programador y Analista de Datos Junior, me especializo en el
            desarrollo de soluciones digitales que combinan programación,
            análisis y gestión. Manejo tecnologías como React, Python, C#, UML,
            Bizagi, bases de datos y diseño web, aplicando metodologías
            estructuradas para optimizar procesos y crear interfaces claras y
            funcionales.
            <br />
            <br />
            Además, integro mi experiencia en administración para aportar una
            visión completa que conecta lo técnico con lo organizacional,
            asegurando que cada proyecto sea eficiente, escalable y orientado a
            los objetivos del cliente o la empresa.
          </p>
          <a
            href="https://wa.me/56922542015"
            target="_blank"
            className="inline-block px-4 py-2 mt-2 rounded-lg bg-secondary hover:bg-secondary/65"
          >
            Contacta conmigo
          </a>
        </div>

        {/* Slider */}
        <div className="flex justify-center w-full">
          <SliderServices />
        </div>
      </div>
    </>
  );
};

export default ServicesPage;
