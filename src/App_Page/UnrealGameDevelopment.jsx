import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience,Discoverexperience1, Research, CroSS, Clients, BoxServices } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function UnrealGameDevelopment() {
    const HedServishname = [
        {
            HedConts: "Unreal game development services",
            pregrs: "Unleash Unreal’s potential: cutting-edge tech, stunning visuals, immersive worlds, seamless gameplay. Elevate your experience with our Unreal expertise."
        }
    ]
    const HedContdata = [
        {
            HedCont: "Embrace unreal game development and redefine gaming experiences",
            pregr: `At ONE CREATORS, we offer a comprehensive suite of Unreal game development services.`
        }
    ]

    const UxresearchData = [
        { Heduser: "Game design and developments", Paruser: "We excel in immersive gameplay with Unreal Engine." }
        , { Heduser: "Art and asset creation", Paruser: "Our talented artists create high-quality 3D assets for game environments, characters, and objects." }
        , { Heduser: "Programming and scripting", Paruser: "Unreal Engine experts: precise and efficient game development with Blueprint and C++." }
        , { Heduser: "Audio integration", Paruser: "Audio experts create immersive game soundscapes: effects, music, integration." }
        , { Heduser: "Testing and quality assurance", Paruser: "Our QA team ensures top standards: rigorous testing, bug resolution, polished gameplay." }
        , { Heduser: "Optimization and performance", Paruser: "We optimize your game for peak performance across platforms." }
        , { Heduser: "Deployment and publishing", Paruser: "Our team guides seamless deployment to app stores and marketplaces." }
        , { Heduser: "Post-launch support and updates", Paruser: "We support your game post-launch with updates and expansions." }
    ]

    const HedContdata1 = [
        {
            HedCont: "Our cross-platform gaming expertise",
            pregr: `Unlocking boundless entertainment across platforms with our seasoned gaming expertise.`
        }
    ]

    const nameOfOs = ["Mobile", "Console", "Computer"]

    const BoxServicesData = [
        { Titale_name: "Seamless integration", Icon_Name: "Seamless_integration.png" },
        { Titale_name: "Multiplayer connectivity", Icon_Name: "Hire_Expert.png" },
        { Titale_name: "User experience", Icon_Name: "User_experience.png" },
        { Titale_name: "CP optimization", Icon_Name: "CP_optimization.png" },
        { Titale_name: "Technological adaptability", Icon_Name: "Technological_adaptability.png" },
        { Titale_name: "CP progression", Icon_Name: "CP_progressionpng.png" },
        { Titale_name: "CP compatibility", Icon_Name: "CP_compatibility.png" },
    ]
    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for unreal game development?",
            PerResearch: "Unleash limitless possibilities with our expertise and innovation."
        }
    ]
    const UXResearchVlue = [
        { V1: "150+", Name: "Unreal game projects completed" },
        { V1: "12+", Name: "Years of experience" },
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
            <Discoverexperience1 HedContdata={HedContdata1} nameOfOs={nameOfOs} />
            <BoxServices mdgridcol3="md:grid-cols-4"  className2="sm:pb-6 pb-6" BoxServicesData={BoxServicesData} />
            <Research UXResearch={UXResearch} UXResearchVlue={UXResearchVlue} />
            
            <div className="pt-10 sm:pt-20">
                <Clients />
            </div>
            <Sectiondiscuss />
        </>
    )
}
