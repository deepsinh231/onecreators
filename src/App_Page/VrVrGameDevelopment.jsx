import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Discoverexperience1, Research, CroSS, Clients, BoxServices } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function VrVrGameDevelopment() {
    const HedServishname = [
        {
            HedConts: "AR/VR game development services",
            pregrs: "ONE CREATORS: AR/VR game development with Unity’s cutting-edge tech for captivating experiences."
        }
    ]
    const HedContdata = [
        {
            HedCont: "Pioneering AR/VR game development for boundless adventures",
            pregr: `Empowering your game ideas with end-to-end AR/VR solutions.`
        }
    ]

    const UxresearchData = [
        { Heduser: "Concept design", Paruser: "Unleash your game’s vision with our unrivaled concept art services, capturing every detail with artistic brilliance." },      
        { Heduser: "Game development", Paruser: "Expert team for seamless AR/VR gaming from start to finish." },      
        { Heduser: "3D modeling and animation", Paruser: "Skilled artists craft lifelike 3D models and animations for your game." },      
        { Heduser: "Interactive gameplay mechanics", Paruser: "We specialize in captivating AR/VR gameplay mechanics, using gesture recognition and motion tracking for engaging experiences." },      
        { Heduser: "Game UI/UX design", Paruser: "UI/UX designers craft appealing interfaces for AR/VR gameplay, ensuring effortless navigation and full immersion." },      
        { Heduser: "Multiplayer integration", Paruser: "Multiplayer expertise for seamless real-time interactions and unforgettable adventures." },     
        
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
            HedResearch: "Why choose ONE CREATORS for AR/VR game development?",
            PerResearch: "Unleash limitless possibilities with our expertise and innovation."
        }
    ]
    const UXResearchVlue = [
        { V1: "30+", Name: "AR/VR projects completed" },
        { V1: "10+", Name: "Industry served" },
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
