import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Arvrapplication() {
    const HedServishname = [
        {
            HedConts: "AR/VR application development services",
            pregrs: `Step into the extraordinary AR/VR world with ONE CREATORS. Redefining immersive experiences, propelling your business into the future, one pixel at a time.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Unleash the power of immersive experiences with AR/VR app development.",
            pregr: `Elevate engagement with ONE CREATORS’ AR/VR solutions.`
        }
    ]
    const UxresearchData = [
        { Heduser: "Custom AR/VR application", Paruser: "Custom AR/VR solutions to meet your objectives." }
        , { Heduser: "Virtual reality experiences", Paruser: "Engage with captivating interactive VR experiences." }
        , { Heduser: "Augmented reality solutions", Paruser: "Enhance with compelling AR apps for products, storytelling, and more." }
        , { Heduser: "Virtual tours & 360° experiences", Paruser: "Showcase offerings with immersive 360° virtual tours." }
        , { Heduser: "AR/VR game development", Paruser: "Immerse with AR/VR games, delivering unforgettable experiences." }
        , { Heduser: "Training & simulation applications", Paruser: "Enable realistic AR/VR training in healthcare, manufacturing, aviation, and more." }
        , { Heduser: "AR/VR for marketing & advertising", Paruser: "Boost engagement with innovative AR/VR experiences for elevated marketing." }
        , { Heduser: "AR/VR for education and e-learning", Paruser: "Revolutionize learning with interactive AR/VR apps for immersive educational experiences." }
        , { Heduser: "AR/VR for retail and e-commerce", Paruser: "Enhance shopping with AR/VR: visualize, try on, decide." }
        , { Heduser: "AR/VR Consultation and Strategy", Paruser: "Benefit from expert AR/VR consultation, roadmap, and success." }
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for AR/VR development?",
            PerResearch: "Elevate reality with ONE CREATORS’ expertise, crafting immersive experiences."
        }
    ]
    const UXResearchVlue = [
        { V1: "30+", Name: "AR/VR projects completed" },
        { V1: "10+", Name: "Industry served" },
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
