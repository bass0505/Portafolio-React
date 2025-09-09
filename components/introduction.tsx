import Image from "next/image";
import { TypeAnimation } from 'react-type-animation';
import CircleImage from "@/components/circle-image";

const Introduction = () => {
    return (
        <div className="z-20 w-full bg-darkBg/60">
            <div className="z-20 grid items-center h-full px-6 py-20 md:px-20 md:grid-cols-2 gap-10">
                <Image src="/home-4.png" priority width="500" height="500" alt="Avatar"  />
                <CircleImage />
                <div className="flex flex-col justify-center max-w-md">
                    <h1 className="mb-5 text-2xl leading-tight text-center md:text-left md:text-4xl md:mb-10">Desarrollo Análisis Diseño Administración y Programación <br />
                      
                    </h1>

                    <p className="mx-auto mb-2 text-xl md:text-xl md:mx-0 md:mb-8">
                        Desarrollador y Analista con amplia experiencia en Administración y Gestión de Empresas, dedicado a ofrecer soluciones efectivas y un desempeño excepcional en cada proyecto.
                    </p>

                    <div className="flex items-center justify-center gap-3 md:justify-start md:gap-10">
                        <a href="/portfolio" className="px-3 py-2 my-2 transition-all border-2 cursor-pointer text-md w-fit rounded-xl hover:shadow-xl hover:shadow-white/50">
                            Proyectos
                        </a>
                        <a href="/about-me"
                            className="px-3 py-2 my-5 transition-all border-2 cursor-pointer text-md w-fit text-secondary border-secondary rounded-xl hover:shadow-xl hover:shadow-secondary" >
                            Conoce mi trayectoria
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Introduction;