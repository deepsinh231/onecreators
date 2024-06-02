import React from 'react'
import { ServiceHed, Ourethics, Businessaffiliates, Container, OurteamPhoto } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function PartnershipAndCollaboration() {
    const HedServishname = [
        {
            HedConts: "Together, let’s achieve more",
            pregrs: "Partnering for success through collaboration and joint ventures enhances outcomes and achieves greater results."
        }
    ]
    const UXResearchS = [
        {
            HedResearch: "A smart partnership solution",
            PerResearch: "Here are a few things which make you confident about us."
        }
    ]
    const Data_tbl = [
        {
            HedResearch: "Outsourcing partnership",
            PerResearch: `Outsource activities such as mobile and web development and design. Partner with us to reduce costs by over 60% with trained personnel. We handle training and technology installation. Contact us to become an extension of your office and benefit at a low cost.`
        },
        {
            HedResearch: "Business partnership",
            PerResearch: `Partner with us for streamlined resource delivery. One Creators offers cost-effective services, including app development, design, and programming within your budget and timeline.`
        }
    ]

    const OurethicsData = [
        { Ourethics_img: "/Services_tailored/Experienced_developers.png", Ourethics_Name: "Experienced developers", Ourethics_Data: "Our seasoned developers deliver reliable and tailored solutions." },
        { Ourethics_img: "/Services_tailored/Streamlined.png", Ourethics_Name: "Streamlined", Ourethics_Data: "Effortless hiring. On-time delivery. We handle logistics, you achieve goals." },
        { Ourethics_img: "/Services_tailored/Quick_team_scaling.png", Ourethics_Name: "Quick team scaling", Ourethics_Data: "Effortlessly scale your team, match top talent, and drive your business forward with seamless transitions and rapid growth." },
        { Ourethics_img: "/Services_tailored/Acute.png", Ourethics_Name: "Reliable", Ourethics_Data: "Redefining business solutions with reliable systems and dedicated services, serving holistic solutions." },
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" ButtonISTrue={true} className='w-full' HedServishname={HedServishname} />
            <Container className="md:py-16 py-10 Together-img">
                <img loading="lazy" className='w-full' src={window.location.origin + "/Overview/Together.webp"} alt="Together" />
            </Container>
            <Container>
                <p className='text-base sm:text-xl  font-normal md:w-9/12 pb-20'>Your competitive edge in outsourcing. Skilled developers, innovative solutions, and cost-effective services. Partner with us for outstanding results. Choose smarter, efficient solutions today.</p>
            </Container>
            <Ourethics smgridcols="sm:grid-cols-2" UXResearchS={UXResearchS} OurethicsData={OurethicsData} />
            <Container className="pb-5 pt-10 sm:pb-10 sm:pt-20">
                <strong className='sm:text-5xl  text-2xl font-bold w-full md:w-9/12'>Business affiliates</strong>
                <p className='text-xl font-normal py-2 w-full md:w-[70%]'>Collaborating for Success.</p>
                <p className='text-base sm:text-xl sm:pt-8 sm:pb-4 pb-0 pt-2  font-normal md:w-9/12'>Boost your business with One Creators—your top choice for software, design, and game development. Benefit from global IT partnerships, expert solutions, and cost-effective designs tailored for optimal growth. Choose us for your success in business.</p>
            </Container>
            <Businessaffiliates Data_tbl={Data_tbl} />
            <Sectiondiscuss discuss="Let’s become a partners" Building="Building your vision with our expertise."/>
        </>
    )
}
