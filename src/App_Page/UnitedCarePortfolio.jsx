import React, { useEffect } from 'react'
import { ServiceHed, Container } from '../Componet'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom'

export default function UnitedCarePortfolio() {
    useEffect(() => {
        document.title = "Unite Care - One Creators: Leading the Way in Design,App, and Game Development."
        // document.documentElement.scrollTop = 0;
    }, [])
    const HedServishname = [
        {
            HedConts: "Revolutionizing healthcare through the united care mobile app",
            pregrs: "United Care is a top healthcare company, offering patient-centered care across multiple hospitals. We prioritize staff development and cutting-edge technology to deliver personalized care from skilled and compassionate professionals."
        }
    ]
    return (
        <>
            <ServiceHed colortx="#7a7a7a" padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full  md:w-[70%]" ButtonISTrue={true} className='w-full' HedServishname={HedServishname} />
            <ProjectsCardImg img={"/portfolio/My-doc-app.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Summary</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>United Care is a leading healthcare company dedicated to providing patient-centered care across a network of state-of-the-art hospitals. Our commitment to excellence is reflected in our core values of staff development and the incorporation of cutting-edge technology to deliver personalized care. At United Care, we believe in empowering our patients with the convenience and accessibility they deserve, which is why we are actively seeking an innovative solution to help streamline the appointment booking and live consultation process.</p>
                    </div>
                </div>
                <div className="flex sm:pb-[100x] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Explore</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>
                                During our exploration phase for the United Care application, we deeply researched patient and healthcare professional needs, assessed technology options, conducted user testing, ensured data security, analyzed competitors, gathered user feedback, and monitored industry trends. This groundwork helped us pinpoint the problems we needed to address in the design and development stages.</p>
                        </div>
                    </div>
                </div>
                <div className="flex pb-10 sm:pb-[80px]   flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Define</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>
                                United Care application project, we distill our research into a clear problem statement. This helps us focus on the key issues faced by patients and healthcare professionals. We also create user personas to better understand our target audience, define the project scope, and set measurable success criteria. This stage sets the direction for the rest of the project.</p>
                        </div>
                    </div>
                </div>
                <p className='text-[26px]'>Wireframe design</p>
            </Container>

            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/Doctor-App-Wireframe.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Design</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            We creatively solved issues related to appointment booking and live consultations, resulting in a streamlined and user-friendly United Care Doctor App. This successful launch marked the achievement of an optimal user-centric healthcare solution, benefiting both patients and healthcare professionals.</p>
                    </div>
                </div>
            </Container>
            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/All-app-page-mockup.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  sm:pt-[70px] pt-6 flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Accomplished</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>We accomplished the development and successful launch of the United Care Doctor App, which effectively streamlined appointment booking and live consultations, enhancing the overall user experience for patients and healthcare professionals.</p>
                    </div>
                </div>
            </Container>
            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-between">
                    <Link to="/portfolio/twpa-foods" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        <span>&lt;</span> Twpa foods
                    </Link>
                    <Link to="/portfolio/ninos-preschool" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">Ninos <span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
