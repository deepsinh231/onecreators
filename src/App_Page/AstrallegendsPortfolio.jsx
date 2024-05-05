import React, { useEffect } from 'react'
import { ServiceHed, Container } from '../Componet'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom'

export default function AstrallegendsPortfolio() {
    useEffect(() => {
        document.title = "Astral legends - One Creators: Leading the Way in Design,App, and Game Development."
    }, [])
    const HedServishname = [
        {
            HedConts: "Astral legends",
            pregrs: "Embark on a cosmic journey in “Astral Legend,” the ultimate mobile space runner. Pilot your spacecraft through thrilling challenges, races, and asteroid battles in the universe."
        }
    ]
    return (
        <>
            <ServiceHed colortx="#7a7a7a" padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full" ButtonISTrue={true} className='w-full' HedServishname={HedServishname} />
            <ProjectsCardImg img={"/portfolio/Game-wall.webp"} />
            <Container>
                <div className="w-full">
                    <p className='text-justify text-lg pb-16 text-[#1B1B1B]'>
                        Embark on an epic cosmic journey like no other in “Astral Legend,” the ultimate endless space runner game designed for mobile! Blast off into the depths of the universe, where you’ll pilot your sleek spacecraft through a mesmerizing world of thrilling challenges, intense races, and epic battles with asteroids and cosmic obstacles.</p>
                </div>
                <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>User-centered design</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            We start by understanding our players, their preferences, and their desires. We conduct thorough user research to gain insights into what makes a game engaging and enjoyable.</p>
                    </div>
                </div>
                <div className="flex sm:pb-[100x] pb-6  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Ideation and innovation</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>Our creative minds brainstorm innovative game concepts, mechanics, and storylines that push the boundaries of gaming. We believe in thinking beyond the ordinary to create unique and captivating experiences.</p>
                        </div>
                    </div>
                </div>
                <div className="flex sm:pb-[100x] pb-6 pt-10  flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Prototyping and playtesting</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>We rapidly prototype game ideas to bring them to life. Playtesting is a continuous process, where we gather real user feedback to refine and improve the game’s mechanics and features.</p>
                        </div>
                    </div>
                </div>
                <div className="flex pb-10 md:pt-10 pt-5 sm:pb-[80px]   flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Artistry and aesthetics</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <div className="text-justify text-lg text-[#1B1B1B]">
                            <p className='pb-4'>Our artists and designers meticulously craft stunning visuals, environments, and characters that set our games apart. We focus on creating visually breathtaking and memorable experiences.</p>
                        </div>
                    </div>
                </div>
            </Container>

            <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/Astral-Legends_home-screen_new_04-scaled.webp"} />
            <Container>
                <div className="flex sm:pb-[70px] pb-6  sm:pt-[70px] pt-6 flex-wrap justify-between">
                    <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
                        <h2 className='pb-3'>Market analysis and trends</h2>
                    </div>
                    <div className="sm:w-[75%]  w-full">
                        <p className='text-justify text-lg text-[#1B1B1B]'>
                            Staying ahead of industry trends is key. We conduct market analysis to understand player expectations and incorporate the latest innovations into our games.</p>
                    </div>
                </div>
                <div className="w-full">
                    <p className='text-justify text-lg text-[#1B1B1B]'>
                        Our commitment to this design thinking process has allowed us to create games that rival those produced by world-leading game companies, and we continue to strive for excellence in every aspect of game development.</p>
                </div>
            </Container>
            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-between">
                    <Link to="/portfolio/ninos-preschool" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        <span>&lt;</span>Ninos
                    </Link>
                    <Link to="/portfolio/czysty-foods-brand-product-design" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        Czysty foods
                        <span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
