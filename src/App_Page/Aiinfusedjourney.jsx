import React, { useEffect } from 'react'
import { ServiceHed, Container, Craftingdesignspage } from '../Componet'
import { Aiinfusedjourneydata, Aiinfusedjourneydata1 } from '../Data/Blog'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom';

export default function Aiinfusedjourney() {
    useEffect(() => {
        document.title = "Mastering the Art of AI-Driven User Experiences: A Symphony of Innovation - One Creators: Leading the Way in Design, App, and Game Development."
    }, [])
    const HedServishname = [
        {
            HedConts: "Elevating UX in the Ai infused journey of digital innovation",
        }
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="lg:w-[90%] w-full" ButtonISTrue={true} className='sm:w-1/2 md:w-2/3 lg:w-[80%] w-full' HedServishname={HedServishname} />
            <Container className="md:pt-14 pt-6">
                <p className='text-[20px] font-normal'>In the ever-evolving landscape of design and technology, the creation of user experiences has evolved into an art form. At <strong>ONE CREATORS</strong>, distinguished as a global leader, we transcend conventions to redefine user interactions through the unparalleled fusion of design and AI. Welcome to a world where technology orchestrates user experiences with sophistication and finesse.</p>
            </Container>
            <ProjectsCardImg img={"/UX-in-Ai-1.webp"} />
            <Craftingdesignspage Craftingdesigns={Aiinfusedjourneydata} />
            <ProjectsCardImg className="py-10" img={"/Ai.webp"} />
            <Craftingdesignspage Craftingdesigns={Aiinfusedjourneydata1} />
            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-between">
                    <Link to="/designs-for-lasting-impact" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        <span>&lt;</span> Designs for impact
                    </Link>
                    <Link to="/whitepapers" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">Whitepapers<span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
