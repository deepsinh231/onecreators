import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience,Discoverexperience1, Research, CroSS, Clients, BoxServices } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Gameart() {
    const HedServishname = [
        {
            HedConts: "Game art services",
            pregrs: "Ignite immersive gaming with our top-tier artistry. Elevate your experience, captivating players with stunning visuals."
        }
    ]
    const HedContdata = [
        {
            HedCont: "Elevate your gaming experience with exquisite game art",
            pregr: `We offer a comprehensive range of solutions to bring your game ideas to life.`
        }
    ]

    const UxresearchData = [
        { Heduser: "Concept art", Paruser: "Unleash your game’s vision with our brilliant concept art." }
        , { Heduser: "Character design", Paruser: "Experience character design excellence with us." }
        , { Heduser: "Environment art", Paruser: "Immerse players in breathtaking worlds by our expert environment artists." }
        , { Heduser: "3D modeling and texturing", Paruser: "Elevate your game with our 3D modeling and texturing expertise." }
        , { Heduser: "UI/UX design", Paruser: "Redesign user interactions with our intuitive UI/UX for engaging gameplay." }
        , { Heduser: "Animation", Paruser: "Experience animation magic: characters brought to life with cinematic movements." }
        , { Heduser: "VFX and special effects", Paruser: "Experience awe-inspiring visual effects that elevate your game and captivate players." }
        , { Heduser: "Game art optimization", Paruser: "Trust us for cross-platform optimization, enhancing player experience." }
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
            HedResearch: "Why choose ONE CREATORS for game art?",
            PerResearch: "Experience visually stunning game art for immersive worlds."
        }
    ]
    const UXResearchVlue = [
        { V1: "1500+", Name: "Game art projects completed" },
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
