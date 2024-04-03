import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Customapplication() {
    const HedServishname = [
        {
            HedConts: "Custom application development services",
            pregrs: `Unlock digital growth with ONE CREATORS. Empower your business through custom app solutions, transforming operations and driving success.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Unleash custom app development’s potential for your business.",
            pregr: `Fuel your business’s growth with our bespoke custom app development solutions, unlocking limitless potential.`
        }
    ]
    const UxresearchData = [
        { Heduser: "Requirements analysis", Paruser: "ONE CREATORS understands your needs. We align custom apps with your goals." }
        , { Heduser: "Design and user experience", Paruser: "We craft visually appealing, user-friendly interfaces for enhanced satisfaction." }
        , { Heduser: "Front-end development", Paruser: "ONE CREATORS: Elevating your app’s UI with seamless cross-device design." }
        , { Heduser: "Back-end development", Paruser: "Our back-end pros handle it all: server logic, complex databases, seamless integration." }
        , { Heduser: "Application testing", Paruser: "We ensure flawless quality through comprehensive testing: function, performance, security." }
        , { Heduser: "Deployment and support", Paruser: "We support your app from start to finish, ensuring a smooth user experience." }
        , { Heduser: "Integration & API Development", Paruser: "We excel in integration, seamlessly connecting your app with existing systems through APIs." }
        , { Heduser: "Cloud solutions", Paruser: "We leverages cloud tech for adaptable apps, meeting evolving business demands." }
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for custom application development?",
            PerResearch: "ONE CREATORS excels in custom application development, delivering exceptional solutions tailored to your unique needs."
        }
    ]
    const UXResearchVlue = [
        { V1: "60+", Name: "Custom applications delivered" },
        { V1: "16+", Name: "Industry served" },
        { V1: "12+", Name: "Years of experience" },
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
