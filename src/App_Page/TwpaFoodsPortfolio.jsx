import React, { useEffect } from 'react'
import { ServiceHed, Container } from '../Componet'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom'

export default function TwpaFoodsPortfolio() {
    useEffect(() => {
        document.title = "Twpa Foods - One Creators: Leading the Way in Design,App, and Game Development."
        document.documentElement.scrollTop = 0;
    }, [])
    const HedServishname = [
        {
            HedConts: "Designing delight elevating TPWA foods chocolate spread",
            pregrs: "TPWA is a food company offering high-quality, healthy, and delicious meals with diverse menu options, promoting accessibility and healthy eating."
        }
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full  md:w-[70%]" ButtonISTrue={true} className='sm:w-1/2 md:w-2/3 lg:w-[60%] w-full' HedServishname={HedServishname} />
            <ProjectsCardImg img={"/projects/Twpa_foods.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Summary</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>TPWA is a leading food company known for its high-quality, wholesome meals and diverse menu. Committed to promoting healthy eating, TPWA offers delicious options that prioritize accessibility. Our portfolio proudly showcases the design of TPWA’s chocolate spread product, including its packaging and label, embodying our dedication to both taste and wellness.</p>
                    </div>
                </div>
                <div className="flex sm:pb-[70x] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Explore</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>Our design journey for TPWA Foods’ chocolate spread delved deep into the world of chocolate enthusiasts. Through empathetic interviews and observations, we discovered their unmet needs and desires. This guided our creation of packaging, labels, and product design, ensuring an emotional connection that resonates. Our exploration enriched the process, resulting in designs that celebrate taste and wellness.</p>
                        </div>
                    </div>
                </div>
                <div className="flex sm:pb-[70x] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Explore</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>Our design journey for TPWA Foods’ chocolate spread delved deep into the world of chocolate enthusiasts. Through empathetic interviews and observations, we discovered their unmet needs and desires. This guided our creation of packaging, labels, and product design, ensuring an emotional connection that resonates. Our exploration enriched the process, resulting in designs that celebrate taste and wellness.</p>
                        </div>
                    </div>
                </div>
            </Container>
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[70px] py-8" img={"/portfolio/Frame-3.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Design</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            Our creative process transforms ideas into reality. With insights and goals in mind, we design packaging, labels, and products that enchant. Collaborating closely with TPWA Foods, we merge innovation with practicality for designs that capture hearts and align with the brand. We’re crafting the unique essence of TPWA Foods’ chocolate spread, making it shine.</p>
                    </div>
                </div>
            </Container>
            <ProjectsCardImg img_class=" w-full" className="sm:py-[30px] py-3" img={"/portfolio/product_Chocolate-spread-2-scaled.webp"} />

            <Container>
                <div className="flex sm:pb-[70px] pb-6  sm:pt-[70px] pt-6 flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Accomplished</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            Our journey culminates with the Accomplished stage, where TPWA Foods’ chocolate spread shines brightly. Crafted through insights, creativity, and collaboration, our designs have exceeded expectations. Embracing both chocolate enthusiasts’ desires and TPWA Foods’ essence, this stage showcases designs adored by TPWA Foods’ customers. The Accomplished stage celebrates the fusion of vision and customer appreciation, bringing forth a truly cherished transformation.</p>
                    </div>
                </div>
            </Container>
            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-between">
                    <Link to="/portfolio/ui-ux-design" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        <span>&lt;</span> XQ global
                    </Link>
                    <Link to="/portfolio/united-care" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">My doctor <span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
