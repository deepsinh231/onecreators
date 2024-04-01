import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Productdesign() {
    const HedServishname = [
        {
            HedConts: "Product design services",
            pregrs: `ONE CREATORS your industrial design partner for growth. Innovative solutions that captivate and drive success. Collaborate for cutting-edge impact.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Transforming concepts into success",
            pregr: `Elevate your product design with our cutting-edge services.`, pregr2: ""
        }
    ]
    const UxresearchData = [
        { Heduser: "Concept development", Paruser: "Collaborate for visionary products. Innovative ideas, brand alignment, target audience focus." }
        , { Heduser: "Design research", Paruser: "Research shapes design. Trends, user preferences, tech insights guide resonating products." }
        , { Heduser: "3D modeling and prototyping", Paruser: "We create 3D models, prototypes. Test, refine before production." }
        , { Heduser: "Materials+Optimize", Paruser: "Choose materials, processes for performance, durability, cost-effectiveness." }
        , { Heduser: "Branding and visual identity", Paruser: "Beyond product, create identity: logos, packaging, branding. Strong market presence." }
        , { Heduser: "Design Improvement", Paruser: "Continuous improvement is key. Refine existing products for relevance and competition." }
        , { Heduser: "Sustainability", Paruser: "Sustainable design: minimal impact, responsible manufacturing." }
        , { Heduser: "Manufacturing expertise", Paruser: "Designers skilled in manufacturing. Quality and cost considered." }
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for product design?",
            PerResearch: "We bring your ideas to life, crafting exceptional products that set new standards in the industry."
        }
    ]
    const UXResearchVlue = [
        { V1: "150+", Name: "Products designed" },
        { V1: "12+", Name: "Industry served" },
        { V1: "10+", Name: "Years of experience" },
    ]
    return (
        <>
            <ServiceHed
                HedServishname={HedServishname} />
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
