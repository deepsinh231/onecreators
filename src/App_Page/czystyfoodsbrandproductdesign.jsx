import React, { useEffect } from 'react'
import { ServiceHed, Container } from '../Componet'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom'

export default function Czystyfoodsbrandproductdesign() {
    useEffect(() => {
        document.title = "Czysty foods - One Creators: Leading the Way in Design,App, and Game Development."
    }, [])
    const HedServishname = [
        {
            HedConts: "Elevating brands, crafting excellence.",
            pregrs: "Czysty-Foods, nestled in Poland, is a top FMCG company known for crafting high-quality, delicious, and wholesome food and beverage products."
        }
    ]
    return (
        <>
            <ServiceHed colortx="#7a7a7a" className="sm:w-1/2 md:w-2/3 lg:w-[60%] w-full" padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full" ButtonISTrue={true} HedServishname={HedServishname} />
            <ProjectsCardImg img={"/portfolio/Cover-inside-cover.webp"} />
            <Container>
                <div className="w-full">
                    <p className='text-justify text-lg pb-16 text-[#1B1B1B]'>Czysty-Foods, a Poland-based FMCG leader, partners with us for stunning brand design. We’ve transformed their products into market standouts, creating eye-catching packaging, logos, and branding that resonate with consumers.</p>
                </div>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Discovery</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            Initial Client Consultation: We begin by understanding your vision, goals, and values. And during market research, we analyze industry trends, competitors, and consumer preferences.</p>
                    </div>
                </div>
                <div className="flex sm:pb-[100x] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Concept development</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>Our creative team brainstorms ideas and concepts. And we sketch initial design concepts on paper to explore possibilities.</p>
                        </div>
                    </div>
                </div>
            </Container>

            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/Logos-options-1.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6 pt-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Crafting brand</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>We iterate designs and select fonts and colors. Logo Design yields a unique and scalable logo. Brand Identity sets comprehensive guidelines and collateral. Packaging and Label Design reflect the brand while complying with regulations. Creative Design adds custom artwork and mockups. We seek client approval, prepare production files, assist in the brand’s launch, and provide post-launch support, ensuring your brand stays fresh and effective.</p>
                    </div>
                </div>
            </Container>
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:pt-[30px] pt-3" img={"/portfolio/Czysty-foods_for-protfolio-1-1.webp"} />
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="" img={"/portfolio/6.webp"} />
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="" img={"/portfolio/3.webp"} />
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:pb-[30px] pb-3" img={"/portfolio/60-1.webp"} />
            <Container>
                <div className="flex sm:pb-[20px] pb-6  sm:pt-[20px] pt-6 flex-wrap justify-between">

                    <div className="w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            Our collaboration with Czysty-Foods has led to a memorable logo, cohesive brand identity, compliant packaging, and visually appealing products. We’ve supported their brand launch, ensuring a strong online presence, and provided ongoing maintenance for a fresh and effective brand image.</p>
                    </div>
                </div>
            </Container>
            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-between">
                    <Link to="/portfolio/astral-legends" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        <span>&lt;</span> Astral legends
                    </Link>
                    <Link to="/portfolio/my-bok" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">My BoK <span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
