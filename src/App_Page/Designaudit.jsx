import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Designaudit() {
    const HedServishname = [
        {
            HedConts: "Design audit services",
            pregrs: `Audit design for innovation and improvement. Analyze assets, processes. Actionable recommendations for change and success.`
        }
    ]
    const HedContdata = [
        { HedCont: "Unlocking the potential of your design", pregr: "Collaborative design audits enhance strategy, meet goals. Analyze assets, processes." }
    ]
    const UxresearchData = [
        { Heduser: "Review existing designs", Paruser: "Reviewing design assets: improve, understand strengths/weaknesses, ensure consistency." }
        , { Heduser: "Evaluation of design", Paruser: "Design audit optimizes workflows, cuts costs, boosts output." }
        , { Heduser: "Analysis", Paruser: "Audit uses feedback, data to understand needs, improve designs effectively." }
        , { Heduser: "Benchmarking", Paruser: "We benchmark against industry standards and competitors to find ways to differentiate and improve." }
    ]
    const UXResearch = [
        { HedResearch: "Why choose ONE CREATOR for design audit?", PerResearch: "ONE CREATORS team enhances user-centered designs, aligning them with industry best practices and your business goals." }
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
