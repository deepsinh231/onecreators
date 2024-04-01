import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Brandingdesign() {
    const HedServishname = [
        {
            HedConts: "Branding design services",
            pregrs: `ONE CREATORS your brand design partner. We create unique and captivating brand identities that drive business growth.`
        }
    ]
    const UxresearchData = [
        { Heduser: "Brand Identity design", Paruser: "Elevate brand with smart Identity design. Captivating, user-friendly, optimized to unlock potential." }
        , { Heduser: "Brand strategy", Paruser: "Fuel brand success. Tailored strategy, authentic storytelling, market analysis. Partner for victory." }
        , { Heduser: "Visual Identity design", Paruser: "Spark your brand with captivating Visual Identity. Elevate presence, partner for impact." }
        , { Heduser: "Packaging, print, digital design", Paruser: "Energize the brand with captivating designs. Elevate your presence." }
    ]
    const HedContdata = [
        { HedCont: "Stunning brand Identities through collaboration", pregr: `Stunning brand identities through collaboration. Let’s bring your brand to life.`, pregr2: "" }
    ]
    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for brand design?",
            PerResearch: "Transforming brands with exceptional design services that leave a lasting impact. Elevate your brand with our strategic and creative branding solutions."
        }
    ]
    const UXResearchVlue = [
        { V1: "1000+", Name: "Design projects delivered" },
        { V1: "18+", Name: "Industry served" },
        { V1: "10+", Name: "Years of experience" },
    ]
    return (
        <>
            <ServiceHed HedServishname={HedServishname} />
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
