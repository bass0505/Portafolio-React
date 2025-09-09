import { BookText, CodeSquare, HomeIcon, UserRound,Award, Linkedin, Twitter, Rss, Twitch, Youtube, Crop, Pencil, Computer, Book, Rocket, Speech, Instagram, Code2, BarChart, PaletteIcon, Briefcase } from "lucide-react";
import { AiOutlineWhatsApp } from "react-icons/ai";
import { BsDatabase, BsWhatsapp } from "react-icons/bs";


export const socialNetworks = [
    
    {
        id: 2,
        logo: <Linkedin size={30} strokeWidth={1} />,
        src: "https://www.linkedin.com/in/bastián-concha-hernandez/",
    },
    {
        id: 1,
        logo: <BsWhatsapp size={30} strokeWidth={1} />,
        src: "https://wa.me/56922542015",
    },
    
];


export const itemsNavbar = [
    {
        id: 1,
        title: "Home",
        icon: <HomeIcon size={25} color="#fff" strokeWidth={1} />,
        link: "/",
    },
    {
        id: 2,
        title: "User",
        icon: <UserRound size={25} color="#fff" strokeWidth={1} />,
        link: "/about-me",
    },
    {
        id: 3,
        title: "Award",
        icon: <Award size={25} color="#fff" strokeWidth={1} />,
        link: "/services",
    },
    {
        id: 4,
        title: "Target",
        icon: <CodeSquare size={25} color="#fff" strokeWidth={1} />,
        link: "/portfolio",
    },
    {
        id: 5,
        title: "Book",
        icon: <Book size={25} color="#fff" strokeWidth={1} />,
        link: "/testimonials",
    },
];

export const dataAboutPage = [
    {
        id: 3,
        title: "Freelance",
        subtitle: "Social media, Marketing, Diseño Grafico",
        description: "Incurrí en el mundo freelance realizando pequeños trabajos de gestión de cuentas en redes sociales, edición de imágenes y creación de diseños digitales, además de adquirir experiencias iniciales en marketing digital.",
        date: "2020",
    },
    {
        id: 1,
        title: "Encargado Mercado Interno",
        subtitle: "Administración y Gestión de empresas",
        description: "1 Año como encargado de un departamentos de ventas, trabajos adminsitrativos, coordinación con un equipo de trabajo y enfoque en cumplir metas.",
        date: "2024",
    },
    {
        id: 2,
        title: "Adminsitrador y digitador",
        subtitle: "Administración y Gestión de empresas",
        description: "3 años de experiencia en cargos administrativos, desde gestión de datos, digitación y logistica. Enfocado en empresas del sector vial y agricolas        ",
        date: "2018,22,23",
    },
]

export const dataCounter = [
    {
        id: 0,
        endCounter: 4,
        text: "Años de experiencia",
        lineRight: true,
        lineRightMobile: true,
    },
    {
        id: 1,
        endCounter: 6,
        text: "Empresas",
        lineRight: true,
        lineRightMobile: false,
    },
    {
        id: 2,
        endCounter: 1000,
        text: "Tazas de cafe",
        lineRight: true,
        lineRightMobile: false,
    },
   
];

export const serviceData = [
    {
    icon: <BsDatabase />,
    title: "Análisis de datos",
    description: "Procesamiento, interpretación y visualización de datos para apoyar la toma de decisiones estratégicas en empresas y proyectos.",
},
{
    icon: <Code2 />,
    title: "Desarrollo web",
    description: "Creación de aplicaciones y sitios web funcionales con React, Tailwind CSS y bases de datos, optimizados para el rendimiento.",
},
{
    icon: <BarChart/>,
    title: "Modelado y gestión de procesos",
    description: "Diseño de diagramas UML y modelado en Bizagi para documentar, mejorar y automatizar flujos de trabajo.",
},
     {
    icon: <PaletteIcon />,
    title: "Diseño digital",
    description:
      "Diseño web creativo con enfoque en usabilidad, accesibilidad y estética, integrando la identidad de marca en cada proyecto.",
  },
  {
    icon: <Briefcase />,
    title: "Gestión administrativa",
    description:
      "Aplicación de experiencia administrativa para integrar la parte técnica con la organizacional, asegurando proyectos escalables y eficientes.",
  },
];

export const dataPortfolio = [
    {
        id: 1,
        title: "Sistema Web MVC PHP",
        image: "/image-1.jpg",
        urlGithub: "https://github.com/bass0505/mcv",
        urlDemo: "#!",
    },
    {
        id: 2,
        title: "Codigo Java",
        image: "/image-2.jpg",
        urlGithub: "https://github.com/bass0505/Codigos-Java",
        urlDemo: "#!",
    },
    {
        id: 3,
        title: "AppQuiz Android Studio",
        image: "/image-3.jpg",
        urlGithub: "https://github.com/bass0505/AppQuiz-Android-Studio",
        urlDemo: "#!",
    },
    {
        id: 4,
        title: "Base de Datos MySql",
        image: "/image-4.jpg",
        urlGithub: "https://github.com/bass0505/Base-de-Datos-MySql",
        urlDemo: "#!",
    },
    
    
];

export const habilidades = [
    {
        id: 1,
        name: "Programación Frontend (React / Next.js)",
        description:
            "Habilidad técnica: Desarrollo de interfaces web interactivas y responsivas utilizando React y Next.js.",
        
    },
    {
        id: 2,
        name: "Bases de Datos y Modelado (SQL / MySQL / UML)",
        description:
            "Habilidad técnica: Diseño y gestión de bases de datos, creación de diagramas UML y consultas SQL",
       
    },
    {
        id: 3,
        name: "Automatización y Lógica (Python / C#)",
        description:
            "Habilidad técnica: Automatización de procesos y desarrollo de aplicaciones para análisis de datos y gestión de información.",
        
    },
    {
        id: 4,
        name: "Diseño Web y Experiencia de Usuario",
        description:
            "Habilidad técnica/blanda: Creación de interfaces intuitivas y estéticamente atractivas, aplicando principios de UX/UI y diseño web.",
       
    },
    {
        id: 5,
        name: "Gestión y Administración de Proyectos",
        description:
            "Habilidad blanda: Planificación, organización y optimización de procesos, integrando la visión técnica con la operativa de la empresa.",
      
    },
    
];