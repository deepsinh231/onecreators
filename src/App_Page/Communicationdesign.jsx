import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Communicationdesign() {
    const HedServishname = [
        {
            HedConts: "Communication design services",
            pregrs: `ONE CREATORS: Impactful design partners. Captivating, innovative solutions drive success. Collaborate for cutting-edge impact.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Revolutionize your industry with expert communication design by ONE CREATORS",
            pregr: `Transform your brand communication with our cutting-edge communication design services.`, pregr2: ""
        }
    ]
    const UxresearchData = [
        { Heduser: "Graphic design", Paruser: "Design experts for print, digital, logos, websites, and more." }
        , { Heduser: "Web design", Paruser: "Elevate online presence with expert web design. Creative and technical mastery." }
        , { Heduser: "Motion graphics", Paruser: "Animate ideas with captivating motion graphics. Engage through videos, ads, digital media." }
        , { Heduser: "Advertising design", Paruser: "Create standout ads. Compelling designs for print, banners, social media, billboards." }
        , { Heduser: "Publication design", Paruser: "Designers craft book, magazine layouts with artful text and images." }
        , { Heduser: "Environmental design", Paruser: "Innovative designs: museums, stores, areas. Enhance experiences, guide effectively." }
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for communication design?",
            PerResearch: "Redefining communication design with captivating visuals and impactful messaging. Elevate your brand’s communication with us."
        }
    ]
    const UXResearchVlue = [
        { V1: "1000+", Name: "Design projects delivered" },
        { V1: "15+", Name: "Industry served" },
        { V1: "12+", Name: "Years of experience" },
    ]
    return (
        <>
            <ServiceHed
                HedServishname={HedServishname} />
            <div className="overflow-hidden">
                <Container>
                    <Swiper_Servi_2 />
                </Container>
            </div>
            <Discoverexperience HedContdata={HedContdata} UxresearchData={UxresearchData} />
            <Research UXResearch={UXResearch} UXResearchVlue={UXResearchVlue} />
            <div className="md:pt-16 pt-5 ">
                <CroSS />
            </div>
            <div className="">
                <Clients />
            </div>
            <Sectiondiscuss />
        </>
    )
}
