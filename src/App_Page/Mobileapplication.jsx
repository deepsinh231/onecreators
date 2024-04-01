import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients, Mobtailored, BoxServices } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Mobileapplication() {
    const HedServishname = [
        {
            HedConts: "Mobile application development services",
            pregrs: `ONE CREATORS: Leading mobile app development. Robust, scalable solutions tailored to you.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Mobile application development expertise",
            pregr: `ONE CREATORS offers mobile app solutions with advanced tech: UI/UX, chatbots, AI, IoT. Human-centric innovation, latest tech expertise.`
        }
    ]
    const nameOfOs = ["iOS", "Android", "Cross Platform"]
    const HedContdata1 = [
        {
            HedCont: "Custom mobile app development tailored to your requirements.",
            pregr: `We transform app design to enhance user experience. Our experienced developers craft secure and scalable apps for diverse industries.`
        }
    ]
    const BoxServicesData = [
        { Titale_name: "Cross-platform App Development Services", Icon_Name: "Cross-platform.png" },
        { Titale_name: "Native App Development Services", Icon_Name: "Native-App.png" },
        { Titale_name: "Wearable App Development Services", Icon_Name: "Wearable-App.png" },
        { Titale_name: "Progressive Web App Development Services", Icon_Name: "Progressive_Web.png" },
        { Titale_name: "UI/UX Design Services", Icon_Name: "Cross_platform.png" },
        { Titale_name: "Hire Expert Mobile App Developers", Icon_Name: "Hire_Expert.png" },
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for mobile application development?",
            PerResearch: "ONE CREATORS doesn’t just develop applications, we craft experiences that enhance your digital footprint and elevate your business to new heights."
        }
    ]
    const UXResearchVlue = [
        { V1: "100+", Name: "Mobile applications developed" },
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
            <Discoverexperience HedContdata={HedContdata} nameOfOs={nameOfOs} />
            <Mobtailored HedContdata1={HedContdata1} />
            <BoxServices BoxServicesData={BoxServicesData} />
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
