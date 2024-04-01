import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Digitalmarketing() {
    const HedServishname = [
        {
            HedConts: "SEO & Digital marketing services",
            pregrs: `DIGISUCCESS: Your digital marketing ally. We captivate, propel, and achieve success together.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Unlocking success in the digital realm",
            pregr: `Amplify your digital presence with our cutting-edge digital marketing services.`
        }
    ]
    const UxresearchData = [
        { Heduser: "Social strategy mastery", Paruser: "Unleash social media’s power. We create, engage, analyze, and drive results." }
        , { Heduser: "SEO", Paruser: "We use advanced SEO techniques: keywords, optimization, links, analytics, for higher rankings." }
        , { Heduser: "Engaging content creation", Paruser: "Content reigns at ONE CREATORS. We engage through blogs, videos, building brand power." }
        , { Heduser: "Data-driven analytics", Paruser: "We analyze data, track conversions, and optimize strategies for maximum ROI." }
        , { Heduser: "Result oriented PPC advertising", Paruser: "Drive traffic with ONE CREATORS’ tailored PPC campaigns for cost-effective results." }
        , { Heduser: "Conversion rate optimization", Paruser: "Boost site performance with ONE CREATORS’ CRO services. Maximize conversions." }
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for digital marketing?",
            PerResearch: "Elevate your brand’s digital marketing with captivating visuals and impactful messaging. Redefine communication design and stand out in the digital landscape."
        }
    ]
    const UXResearchVlue = [
        { V1: "300+", Name: "Digital marketing campaign completed" },
        { V1: "14+", Name: "Industry served" },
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
