import React from 'react'
import { ServiceHed, Ourethics, Businessaffiliates, Container, ScrollableTabsButtonVisible } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Careers() {
    const HedServishname = [
        {
            HedConts: "Let’s become a CREATORS",
            pregrs: "Become a part of our eclectic group and push boundaries while co-creating brilliance."
        }
    ]
    const UXResearchS = [
        {
            HedResearch: "The building blocks of our culture",
            PerResearch: "At ONE CREATORS, we adopt a holistic approach towards the workplace."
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
        { Ourethics_img: "/Services_tailored/Cultural_diversity.png", Ourethics_Name: "Cultural diversity", Ourethics_Data: "Our design team is a melting pot of diverse backgrounds and perspectives, each adding their own unique touch to our culture." },
        { Ourethics_img: "/Services_tailored/Learning_and_growth.png", Ourethics_Name: "Learning and growth", Ourethics_Data: "We believe in fostering multi-dimensional growth and wholeheartedly encourage active participation in every facet of our work." },
        { Ourethics_img: "/Services_tailored/Passion_and_respect.png", Ourethics_Name: "Passion and respect", Ourethics_Data: "Our devotion to design stems from our deep appreciation for diverse perspectives and our eagerness to embrace the uncharted territory." },
        { Ourethics_img: "/Services_tailored/Here_to_thrive.png", Ourethics_Name: "Here to thrive", Ourethics_Data: "Savor the fusion of flavors and inspiration in our thriving work culture. Experience the essence of work and play, where joy abounds." },
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" ButtonISTrue={true} className='w-full' HedServishname={HedServishname} />
            <Container className="md:py-16 py-10 Together-img">
                <img className='w-full' src={window.location.origin + "/Overview/Careers.webp"} alt="Careers" />
            </Container>
            <Container>
                <p className='text-base sm:text-xl  font-normal md:w-9/12 pb-20'>We overcome obstacles, create change, and make a positive impact. With collaboration and strong values, we push boundaries, driven by a shared vision. Together, we strive for excellence and greatness.</p>
            </Container>
            <Ourethics smgridcols="sm:grid-cols-2" UXResearchS={UXResearchS} OurethicsData={OurethicsData} />
            <Container className="pb-5 pt-10 sm:pb-10 sm:pt-20">
                <strong className='sm:text-5xl  text-2xl font-bold w-full md:w-9/12'>Join our team to <br /> become a CREATORS!</strong>
                <p className='text-xl font-normal py-2 w-full md:w-[80%]'>We seek talented individuals with an entrepreneurial mindset, a passion for success, and the confidence to change the world through technology.</p>
                <p className='text-base sm:text-xl sm:pt-8 sm:pb-4 pb-0 pt-2  font-normal md:w-9/12'>Boost your business with One Creators—your top choice for software, design, and game development. Benefit from global IT partnerships, expert solutions, and cost-effective designs tailored for optimal growth. Choose us for your success in business.</p>
            </Container>
            <Businessaffiliates Data_tbl={Data_tbl} />
            <ScrollableTabsButtonVisible />
            <Sectiondiscuss discuss="Seeking a transformation?" Letstalkbtn="Join us" Building="Unleash your creativity with us let’s make brilliance happen together." />
        </>
    )
}
