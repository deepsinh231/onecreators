import React, { useEffect } from 'react'
import { ServiceHed, Container } from '../Componet'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom'

export default function UiUxDesignPortfolio() {
    useEffect(() => {
        document.title = "XQ Globle - One Creators: Leading the Way in Design,App, and Game Development."
        document.documentElement.scrollTop = 0;
    }, [])

    const HedServishname = [
        {
            HedConts: "Creating a system to identify top talent",
            pregrs: "XQ is a global Business Process Management company enabling business transformation in the areas of finance, accounting, and recruitment operations."
        }
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full  md:w-[70%]" ButtonISTrue={true} className='sm:w-1/2 md:w-2/3 lg:w-[60%] w-full' HedServishname={HedServishname} />
            <ProjectsCardImg img={"/projects/XQ_global.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Summary</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>XQ is a company that specializes in Business Process Management and provides solutions for business transformation in the areas of finance, accounting, and recruitment operations. As a global company, XQ offers a range of services to help businesses optimize their processes and improve their operations. Through its expertise in BPM, XQ helps clients achieve greater efficiency, cost savings, and improved quality in their business processes.</p>
                    </div>
                </div>
                <div className="flex sm:pb-[70x] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Explore</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>
                                Our client, XQ Global, wanted us to redesign their old website to improve user experience and generate more leads. We conducted a thorough discovery process, understanding their business, target audience, and competitors.</p>
                            <p className='py-4'>During the discovery process, we found key issues with the website: confusing navigation, slow loading times, and an outdated design. To solve these problems, we created a customized strategy:</p>
                            <ul className='py-4 md:pl-7 sm:pl-5 pl-4 list-decimal'>
                                <li>A modern design that matches their brand identity.</li>
                                <li>Simplified navigation for easier access to information.</li>
                                <li>A mobile-friendly layout for a better user experience.</li>
                                <li>Integration of lead generation forms and calls-to-action.</li>
                            </ul>
                            <p className='py-4'>The new website design yielded impressive results. Users spent more time on the site and interacted with the content. Moreover, the website generated 25% more leads, leading to increased revenue.</p>
                            <p className='pt-4'>In summary, our website design discovery process helped us understand our client’s business and deliver a tailored solution that met their needs.</p>
                        </div>
                    </div>
                </div>
            </Container>
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[70px] py-8" img={"/portfolio/1.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Define</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            To ideate XQ’s website, focus on their core values and services in BPM. Design a visually appealing, user-friendly site that communicates value and showcases expertise. Ensure mobile responsiveness and address client pain points. Include case studies, testimonials, and success stories. Create a website that resonates with the target audience.</p>
                    </div>
                </div>
                <p className='text-[26px]'>Wireframe design</p>
            </Container>
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/XQ-Website-Wireframe.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Design</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>Our focus was on creating a visually captivating and user-friendly website for XQ. We addressed issues like confusing navigation and outdated design. Our modern interface aligned with XQ’s brand identity and optimized mobile responsiveness. We integrated lead generation elements and showcased client testimonials to enhance user engagement and generate valuable outcomes.</p>
                    </div>
                </div>
            </Container>
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/XQ-Website-desgn-file.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  sm:pt-[70px] pt-6 flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Accomplished</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>We successfully improved the XQ website with streamlined navigation, modern design, and mobile optimization. Strategic integration of lead generation elements increased conversions, while client testimonials built trust. These enhancements positively impacted XQ’s online presence and business growth.</p>
                    </div>
                </div>
            </Container>
            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-between">
                    <Link to="#" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        {/* <span>&lt;</span> Twpa foods */}
                    </Link>
                    <Link to="/portfolio/twpa-foods" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">Twpa foods <span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
