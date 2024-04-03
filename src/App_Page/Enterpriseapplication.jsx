import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Enterpriseapplication() {
    const HedServishname = [
        {
            HedConts: "Enterprise application development services",
            pregrs: `We transform enterprises with top-notch services, driving growth and revolutionizing operations. Collaborate with us for extraordinary outcomes and digital success.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Empower your enterprise with digital triumphs in the digital sphere",
            pregr: `Unleash innovation for your enterprise application development with ONE CREATORS. Redefine online success with creative solutions.`
        }
    ]
    const UxresearchData = [
        { Heduser: "Custom application", Paruser: "Tailor-made applications designed to meet specific business requirements and workflows." }
        , { Heduser: "Enterprise software integration", Paruser: "Integration of various software systems and applications to ensure seamless data flow and enhanced efficiency." }
        , { Heduser: "Legacy system modernization", Paruser: "Upgrading and transforming outdated legacy systems into modern, scalable, and efficient applications." }
        , { Heduser: "Cloud application", Paruser: "Building cloud-native applications or migrating existing applications to cloud platforms for improved scalability and flexibility." }
        , { Heduser: "ERP solutions", Paruser: "Designing and implementing ERP systems to integrate and streamline business processes across departments." }
        , { Heduser: "CRM solutions", Paruser: "Developing customer relationship management platforms to manage customer interactions, sales processes, and marketing campaigns." }
        , { Heduser: "Intelligence and analytics", Paruser: "Implementing tools and technologies to gather, analyze, and visualize business data for informed decision-making." }
        , { Heduser: "Security and compliance", Paruser: "Ensuring application security, data protection, and compliance with industry standards and regulations." }
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for enterprise application development?",
            PerResearch: "Choose ONE CREATORS for enterprise development and experience unparalleled success with innovative solutions and captivating experiences."
        }
    ]
    const UXResearchVlue = [
        { V1: "25+", Name: "Enterprise applications delivered" },
        { V1: "12+", Name: "Industry served" },
        { V1: "10+", Name: "Years of experience" },
    ]
    return (
        <>
            <ServiceHed HedServishname={HedServishname}/>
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
