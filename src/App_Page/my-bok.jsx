import React, { useEffect } from 'react'
import { ServiceHed, Container } from '../Componet'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom'

export default function Mybok() {
    useEffect(() => {
        document.title = "My bok - One Creators: Leading the Way in Design,App, and Game Development."
    }, [])
    const HedServishname = [
        {
            HedConts: "Where music meets style",
            pregrs: "My Bok is where Music Meets Design. Immerse yourself in a world of innovative tunes and captivating visuals. Discover soulful melodies and collaborate with artists in a creative haven where music finds its true essence."
        }
    ]
    return (
        <>
            <ServiceHed colortx="#7a7a7a" padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="lg:w-[90%] w-full" ButtonISTrue={true} className='sm:w-1/2 md:w-2/3 lg:w-[50%] w-full' HedServishname={HedServishname} />
            <ProjectsCardImg img={"/portfolio/cover.webp"} />
            <Container>
                <div className="w-full">
                    <p className='text-justify text-lg pb-16 text-[#1B1B1B]'>My Bok’s company app is where music takes the spotlight. It’s a collaborative platform for musicians, producers, and creative minds, fostering innovation and delivering soulful musical experiences. Our vision is to be the ultimate destination for music enthusiasts and artists, representing the power of creativity and the universal language of music.</p>
                </div>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Explore</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            During the exploration stage for My Bok, we thoroughly researched the needs of musicians, producers, and artists. We conducted in-depth tech research, refined our approach through user testing, prioritized data security, assessed competitors, gathered user feedback, and tracked industry trends. This groundwork identified our key challenges for the design and development phases.</p>
                    </div>
                </div>
                <div className="flex sm:pb-[100x] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Define</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>
                                In the Define stage for My Bok, we distilled insights from exploration, creating a clear problem statement. We fused user needs, tech potential, and creative vision into focused objectives. This step set the foundation for crafting a music platform that harmonizes innovation with soulful experiences, ensuring alignment with our audience’s aspirations.</p>
                        </div>
                    </div>
                </div>
                <div className="flex sm:pb-[100x] pt-6 pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Design</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>
                                In My Bok’s Design stage, we turned ideas into user-friendly solutions, drawing from the Define phase. We prioritized collaboration among musicians, producers, and creatives, creating an inspiring platform at the intersection of music and innovation.</p>
                        </div>
                    </div>
                </div>
            </Container>

            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/Music-app-pre-2-1024.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6 pt-6 flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Accomplished</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>

                            In building My Bok, we’ve created an innovative music platform that fosters seamless collaboration among musicians, producers, and creatives. Our user-centric design ensures an intuitive experience, and My Bok stands as a hub for artists, offering captivating musical experiences. We’re committed to staying current with industry trends, keeping My Bok at the forefront of innovation.</p>
                    </div>
                </div>
            </Container>
            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-between">
                    <Link to="/portfolio/czysty-foods-brand-product-design" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        <span>&lt;</span> Czysty foods
                    </Link>
                    <Link to="/portfolio/astral-legends" className="sm:text-[32px] hidden text-[18] text-[#ed1c24] font-medium">Astral legends <span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
