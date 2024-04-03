import React from 'react'
import { ServiceHed, Ourethics, ResearchUS, Container, OurteamPhoto } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function AboutUs() {
    const HedServishname = [
        {
            HedConts: "We are ONE CREATORS",
            pregrs: "Create new capabilities and respond to the technology needs of tomorrow, today."
        }
    ]
    const UXResearchS = [
        {
            HedResearch: "Our ethics",
            PerResearch: "Driving innovation through new-age technology."
        }
    ]

    const UXResearchVlue = [
        { V1: "2100+", Name: "Projects delivered" },
        { V1: "16+", Name: "Industry serveds" },
        { V1: "8+", Name: "Awards" },
    ]
    const OurethicsData = [
        { Ourethics_img: "/Services_tailored/Inclusive.png", Ourethics_Name: "Inclusive", Ourethics_Data: "Process faster and better so that you can maintain your market advantage and leadership." },
        { Ourethics_img: "/Services_tailored/Acute.png", Ourethics_Name: "Acute", Ourethics_Data: "Humanizing tech for the competitive landscape for meaning-driven technology innovations." },
        { Ourethics_img: "/Services_tailored/Respectful.png", Ourethics_Name: "Respectful", Ourethics_Data: "Redefining business solutions with reliable systems and dedicated services, serving holistic solutions." },
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" ButtonISTrue={true} className='w-full' HedServishname={HedServishname} />
            <ResearchUS UXResearchVlue={UXResearchVlue} />
            <Container>
                <p className='text-xl font-normal md:w-9/12 pb-20'>One Creators has rapidly grown globally, serving clients in 60+ countries. We offer IT services and industry-focused solutions to 24 domains worldwide. Our expertise drives digital transformation and creates value through emerging technologies.</p>
            </Container>
            <Ourethics UXResearchS={UXResearchS} OurethicsData={OurethicsData} />
            <Container className="pb-5 pt-10 sm:pb-10 sm:pt-20">
                <strong className='text-4xl font-bold w-full md:w-9/12'>Our team</strong>
                <p className='text-xl font-normal py-5 w-full md:w-[70%]'>Our team not only step beyond power-consulting our customers at the right time and on the right aspect they believe in delivering finesse, along with added values.</p>
            </Container>
            <OurteamPhoto />
            <Sectiondiscuss />
        </>
    )
}
