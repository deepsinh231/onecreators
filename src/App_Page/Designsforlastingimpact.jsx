import React, { useEffect } from 'react'
import { ServiceHed, Container, Craftingdesignspage } from '../Componet'
import { Craftingdesigns } from '../Data/Blog'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom';

export default function Designsforlastingimpact() {
    useEffect(() => {
        document.title = "Designs for lasting impact - One Creators: Leading the Way in Design,App, and Game Development."
    }, [])
    const HedServishname = [
        {
            HedConts: "Crafting designs for lasting impact",
        }
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="lg:w-[90%] w-full" ButtonISTrue={true} className='sm:w-1/2 md:w-2/3 lg:w-[60%] w-full' HedServishname={HedServishname} />
            <Container className="md:pt-14 pt-6">
                <p className='text-[20px] font-normal'>In a world where design saturates every facet of our lives, standing out amidst the sea of visuals is no longer a luxury but a necessity. This is where the concept of <strong>“Design Beyond Aesthetics: Unleashing Creativity for Lasting Impact”</strong> emerges—a philosophy that transcends the conventional boundaries of design, leaving an indelible mark on audiences, businesses, and societies alike.</p>
            </Container>
            <ProjectsCardImg img={"/Crafting-Designs.webp"} />
            <Craftingdesignspage Craftingdesigns={Craftingdesigns} />
            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-between">
                    <Link to="/whitepapers" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
                        <span>&lt;</span> Whitepapers
                    </Link>
                    <Link to="/aiinfusedjourney" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">Ai infused journey<span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
