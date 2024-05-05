import React from 'react';
import { ServiceHed } from '../Componet'
import { Sectiondiscuss, ProjectsCard } from '../Page'



export default function Projects() {
    const HedServishname = [
        {
            HedConts: "Our canvas tells a story",
            pregrs: "We deliver sustainable and futuristic design and technology solutions for startups and enterprises."
        }
    ]
    const projects_page_data = [
        {
            name: "XQ global",
            sub_name: "Website development • Branding design • Visual design",
            data: "XQ is a global Business Process Management company enabling business transformation in the areas of finance, accounting, and recruitment operations.",
            img: "/projects/XQ_global.webp",
            link: "/portfolio/ui-ux-design"
        },
        {
            name: "Twpa foods",
            sub_name: "Product design • Packaging design • Branding design",
            data: "TPWA is a food company offering high-quality, healthy, and delicious meals with diverse menu options, promoting accessibility and healthy eating.",
            img: "/projects/Twpa_foods.webp",
            link: "/portfolio/twpa-foods"
        },
        {
            name: "United care",
            sub_name: "Website development • Mobile application development",
            data: "United Care is a top healthcare company, offering patient-centered care across multiple hospitals. We prioritize staff development and cutting-edge technology to deliver personalized care from skilled and compassionate professionals.",
            img: "/projects/United_care.webp",
            link: "/portfolio/united-care"
        },
        {
            name: "Ninos preschool",
            sub_name: "Mobile application development",
            data: "Ninos sparks holistic growth through play and values like curiosity and innovation. We’re pioneering preschool education, driven by research and real-world needs.",
            img: "/projects/Ninos_preschool.webp",
            link: "/portfolio/ninos-preschool"
        },
        {
            name: "Astral legends",
            sub_name: "Game development • Game art",
            data: "Embark on a cosmic journey in “Astral Legend,” the ultimate mobile space runner. Pilot your spacecraft through thrilling challenges, races, and asteroid battles in the universe.",
            img: "/projects/Astral_legends.webp",
            link: "/portfolio/astral-legends"
        },
        {
            name: "Czysty foods",
            sub_name: "Logo • Branding • Product • Label and creative design",
            data: "Czysty-Foods, nestled in Poland, is a top FMCG company known for crafting high-quality, delicious, and wholesome food and beverage products.",
            img: "/projects/Czysty_foods.webp",
            link: "/portfolio/czysty-foods-brand-product-design"
        },
        {
            name: "My BoK",
            sub_name: "Mobile application development",
            data: "Where Music Meets Design. Immerse in innovative tunes, soulful melodies, and artistic collaborations—a creative haven where music finds true essence.",
            img: "/projects/My_BoK.webp",
            link: "/portfolio/my-bok"
        },
    ]

    return (
        <>
            <ServiceHed padding="lg:pt-28 pb-5 md:pb-32 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full  md:w-[70%]" ButtonISTrue={true} className=' w-full' HedServishname={HedServishname} />
            <ProjectsCard projects_page_data={projects_page_data} />
            <Sectiondiscuss />

        </>
    )
}
