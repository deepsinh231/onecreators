import React, { useEffect } from 'react'
import { ServiceHed, Container, Craftingdesignspage } from '../Componet'
import { Mergingrealityanddigitalfantasy1, Mergingrealityanddigitalfantasy2 } from '../Data/Blog'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom';

export default function Mergingrealityanddigitalfantasy() {
    useEffect(() => {
        document.title = "Merging reality and digital fantasy : A Symphony of Innovation - One Creators: Leading the Way in Design, App, and Game Development."
    }, [])
    const HedServishname = [
        {
            HedConts: "Merging reality and digital fantasy",
        }
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="lg:w-[90%] w-full" ButtonISTrue={true} className='sm:w-1/2 md:w-2/3 lg:w-[50%] w-full' HedServishname={HedServishname} />
            <Container className="md:pt-14 pt-6">
                <p className='text-[20px] font-normal'>Delve into a realm where reality converges with the digital, crafting immersive experiences that captivate and transform. This white paper illuminates the artistry, challenges, and strategies behind the creation of immersive encounters that not only captivate but resonate deeply with users.</p>
            </Container>
            <ProjectsCardImg img={"/AR-VR-ex.webp"} />
            <Container className="pt-6">
                <p className='text-[20px] font-normal'>Immersive experiences transcend the ordinary, beckoning us to explore uncharted dimensions. Augmented reality (AR), virtual reality (VR), and mixed reality (MR) whisk us away to realms where the lines blur between the physical and the digital.</p>
            </Container>
            <Container className="pt-6">
                <p className='text-[20px] font-normal'>AR layers information onto our world, while VR immerses us in wholly digital realms. MR merges the two, forging a bridge between reality and the ethereal.</p>
            </Container>
            <Container className="pt-6">
                <p className='text-[20px] font-normal'>These experiences hold transformative potential across sectors—education, healthcare, gaming, and marketing. They reshape learning, facilitate treatment, and birth new narratives within games and campaigns.</p>
            </Container>
            <Craftingdesignspage Craftingdesigns={Mergingrealityanddigitalfantasy1} />
            <ProjectsCardImg className="py-0" img={"/immersive-experiences.webp"} />
            <Craftingdesignspage Craftingdesigns={Mergingrealityanddigitalfantasy2} />

            <div className="sm:py-10 py-5"></div>
            <Line_PO />
            <div className="py-4"></div>
            <Container>
                <div className="flex justify-end">
                    <Link to="/designs-for-lasting-impact" className="sm:text-[32px] text-[18] hidden text-[#ed1c24] font-medium">
                        <span>&lt;</span> Designs for impact
                    </Link>
                    <Link to="/blogs" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">Read blogs<span>&gt;</span></Link>
                </div>
            </Container>
            <div className="sm:py-16 py-10"></div>
            <Sectiondiscuss />
        </>
    )
}
