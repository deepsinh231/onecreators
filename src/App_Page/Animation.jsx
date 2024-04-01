import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Animation() {
    const HedServishname = [
        {
            HedConts: "Animation services",
            pregrs: `Elevate animation with ONE CREATORS. Expertise, creativity, and exceptional visuals come alive on screen.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Revolutionize your industry with ONE CREATORS expert animations.",
            pregr: `Simplify complex concepts, innovate with creativity, and achieve success. Let’s redefine possibilities and make your mark.`, pregr2: ""
        }
    ]
    const UxresearchData = [
        { Heduser: "Explainer videos", Paruser: "Experts in brief explainer videos. Simplifying with visuals and storytelling to engage and promote." }
        , { Heduser: "2D and 3D animation", Paruser: "Pick 2D/3D animations for your needs. Captivating visuals guaranteed." }
        , { Heduser: "Motion graphics animation", Paruser: "Boost content with dynamic motion graphics. Animations elevate visual appeal." }
        , { Heduser: "Character animation", Paruser: "Animate characters for promos, games, series – expertly crafted for connection." }
        , { Heduser: "Storyboarding and concept art", Paruser: "Plan with precision. Storyboards and concepts align with your vision." }
        , { Heduser: "Editing and post-production", Paruser: "Fine-tune animations for distribution. Enhance visuals and audio in post-production." }
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for animation design?",
            PerResearch: "Enhance your brand’s storytelling through captivating animations and powerful messaging by teaming up with us, the trailblazers in revolutionizing animation design."
        }
    ]
    const UXResearchVlue = [
        { V1: "100+", Name: "Animation projects delivered" },
        { V1: "5+", Name: "Animation awards" },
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
