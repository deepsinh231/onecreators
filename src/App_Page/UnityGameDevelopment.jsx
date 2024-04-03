import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Discoverexperience1, Research, CroSS, Clients, BoxServices } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function UnityGameDevelopment() {
    const HedServishname = [
        {
            HedConts: "Unity game development services",
            pregrs: "Unleash Unity’s boundless possibilities. Create captivating games with stunning visuals, seamless gameplay, and expertise."
        }
    ]
    const HedContdata = [
        {
            HedCont: "Masterful unity game development for next-level experiences",
            pregr: `We offer a comprehensive range of solutions to bring your game ideas to life.`
        }
    ]

    const UxresearchData = [
        { Heduser: "Game design and development", Paruser: "We design gameplay mechanics, levels, and features using Unity." }
        , { Heduser: "Art and asset creation", Paruser: "Our artists excel in crafting 3D assets for game environments, characters, and objects." }
        , { Heduser: "Programming and scripting", Paruser: "Unity experts, customizing game logic, AI, interfaces, and systems with C#." }
        , { Heduser: "AR/VR development", Paruser: "Expertise in Unity for captivating VR and AR environments." }
        , { Heduser: "Cross-platform development", Paruser: "Deploy across platforms: mobile (iOS, Android), consoles, and desktop." }
        , { Heduser: "Multiplayer and networking", Paruser: "Craft engaging multiplayer experiences with online functionality and real-time gameplay." }
        , { Heduser: "Audio integration", Paruser: "Elevate immersion through expertly crafted audio, bringing your game world to life." }
        , { Heduser: "Quality assurance and testing", Paruser: "Flawless gameplay: rigorous testing, bug fixes, performance optimization." }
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
            HedResearch: "Why choose ONE CREATORS for unity game development?",
            PerResearch: "Unleash limitless possibilities with our expertise and innovation."
        }
    ]
    const UXResearchVlue = [
        { V1: "50+", Name: "Unity game projects completed" },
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
            <BoxServices mdgridcol3="md:grid-cols-4" more={"& more"} className2="sm:pb-6 pb-6" BoxServicesData={BoxServicesData} />
            <Research UXResearch={UXResearch} UXResearchVlue={UXResearchVlue} />

            <div className="pt-10 sm:pt-20">
                <Clients />
            </div>
            <Sectiondiscuss />
        </>
    )
}
