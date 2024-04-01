import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Uxresearch() {
    const HedServishname = [
        {
            HedConts: "User experience research services",
            pregrs: `Discover customer needs with UX research. Expert insights for resonating products. Partner for elevated user experience, business growth.`
        }
    ]
    const HedContdata = [
        { HedCont: "Discover the secret to exceptional user experience", pregr: "Uncover invaluable insights and optimize user experiences with our leading-edge user experience research services." }
    ]
    const UxresearchData = [
        { Heduser: "Usability testing", Paruser: "Enhance product UX with usability testing. Actionable insights for improvement." }
        , { Heduser: "Heuristic analysis", Paruser: "Expert analysis optimizes website/app for exceptional user experience." }
        , { Heduser: "Design audit", Paruser: "Elevate UX with One Creators’ design audit. Expert analysis, actionable recommendations for optimized design." }
        , { Heduser: "Evolving trends", Paruser: "Innovative and emerging ideas service at One Creators – explore new possibilities and stay ahead of the curve." }
        , { Heduser: "User experience research", Paruser: "Refine UX with One Creators’ research service. Expert insights for user-centric optimization." }
        , { Heduser: "User culture exploration", Paruser: "Explore insights with One Creators’ User Culture. Optimize for user-centric experience." }
    ]
    const UXResearch = [
        { HedResearch: "Why choose ONE CREATORS for UX research?", PerResearch: "Crafting experiences that enhance your digital footprint and elevate your business with UX research services by ONE CREATORS." }
    ]
    const UXResearchVlue = [
        { V1: "50+", Name: "Design research conducted" },
        { V1: "16+", Name: "Industry served" },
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
