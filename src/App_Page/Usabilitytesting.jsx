import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Usabilitytesting() {
    const HedServishname = [
        {
            HedConts: "Usability testing services",
            pregrs: `Enhance digital experiences with Usability Testing. Optimize for seamless user interactions.`
        }
    ]
    const HedContdata = [
        { HedCont: "Empowering user-centered design", pregr: `Boost design strategy with collaborative usability testing.`, pregr2: " Achieve business goals through improved processes." }
    ]
    const UxresearchData = [
        { Heduser: "Test planning and strategy", Paruser: "Plan, execute usability testing. Develop strategies, recruit, test, analyze results." }
        , { Heduser: "Testing scenarios and tasks", Paruser: "Simulate real-world tasks, measure design effectiveness." }
        , { Heduser: "Recruitment and screening", Paruser: "Find right users for testing. We handle recruitment, screening, ensuring actionable results." }
        , { Heduser: "Conducting the test", Paruser: "Test user experience, gather feedback for improvements." }
        , { Heduser: "Analyzing data", Paruser: "Analyze usability data for actionable insights, enhance user experience." }
        , { Heduser: "Reporting findings", Paruser: "Comprehensive reporting: insights, recommendations for better design and experience." }
    ]
    const UXResearch = [
        { HedResearch: "Why choose ONE CREATORS for usability testing?", PerResearch: "ONE CREATORS enhance your design strategy by analyzing assets, benchmarking, optimizing, and ensuring a positive user experience that aligns with business goals." }
    ]
    const UXResearchVlue = [
        { V1: "100+", Name: "UT projects completed" },
        { V1: "11+", Name: "Industry served" },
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
