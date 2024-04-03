import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Discoverexperience1, Research, CroSS, Clients, BoxServices } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function MobileGameDevelopment() {
    const HedServishname = [
        {
            HedConts: "Mobile game development services",
            pregrs: "Our experts create visually stunning games with cutting-edge technology for an immersive gaming experience."
        }
    ]
    const HedContdata = [
        {
            HedCont: "Unleash the magic of mobile game development with ONE CREATORS",
            pregr: `Unmatched mobile iOS and android game development services.`
        }
    ]

    const UxresearchData = [
        { Heduser: "Concept design", Paruser: "Unleash your game’s vision with our unparalleled concept art, bringing ideas to life brilliantly." },      
        { Heduser: "Game design", Paruser: "Our skilled designers create immersive game experiences, crafting every aspect for seamless, enjoyable gameplay." },      
        { Heduser: "iOS and android development", Paruser: "Our experts create top-performing games for iOS and Android, ensuring a great user experience." },      
        { Heduser: "Art and animation", Paruser: "Our artists bring your game to life on iOS and Android, mesmerizing players." },      
        { Heduser: "Quality assurance", Paruser: "Our QA experts rigorously test your iOS and Android game for flawless cross-device gaming." },      
        { Heduser: "Monetization strategies", Paruser: "We optimize iOS and Android game monetization for profit and user experience." },      
        { Heduser: "App store and play store compliance", Paruser: "We aid in iOS and Android app submission for a seamless dual-platform launch." },      
        { Heduser: "Post-launch support", Paruser: "We continuously optimize and update your iOS and Android games." },      
        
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
            HedResearch: "Why choose ONE CREATORS for Mobile game development ?",
            PerResearch: "Unleash limitless possibilities with our expertise and innovation."
        }
    ]
    const UXResearchVlue = [
        { V1: "50+", Name: "Mobile games developed" },
        { V1: "5+", Name: "Game awards" },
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
