import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Uxuidesign() {
  const HedServishname = [
    {
        HedConts: "UX/UI design services",
        pregrs: `ONE CREATORS crafts immersive digital journeys. Experienced UX/UI designers create captivating, intuitive interfaces for seamless user experiences.`
    }
]
  const HedContdata = [
    { HedCont: "Exceptional design, exceptional experiences", pregr: "Enhance user experiences with our cutting-edge UX/UI design services." }
  ]
  const UxresearchData = [
    { Heduser: "User Research", Paruser: "Create user-friendly experiences based on best practices. User research ensures effortless design fit." }
    , { Heduser: "Information architecture", Paruser: "Craft stunning, user-friendly interfaces. IA prioritizes user-centered design for functional solutions." }
    , { Heduser: "Wireframing", Paruser: "Create clear and intuitive layouts that define website or app structure and functionality." }
    , { Heduser: "Digital prototyping", Paruser: "Create interactive designs, tested for usability. User-centered, visually appealing solutions." }
    , { Heduser: "Visual design", Paruser: "Transform wireframes with engaging visuals. Expertise brings digital products to life." }
    , { Heduser: "Interaction design", Paruser: "Craft seamless user experiences. Elevate digital product with smart interaction design." }
    , { Heduser: "Responsive design", Paruser: "Responsive designs for consistent, engaging experiences across devices." }
    , { Heduser: "UI/UX evaluation", Paruser: "Evaluate UI/UX, identify strengths, improvements. Expert analysis boosts user satisfaction, engagement." }
  ]
  const UXResearch = [
    { HedResearch: "Why choose ONE CREATORS for UX/UI design?", PerResearch: "We craft seamless and intuitive user experiences through innovative UX/UI design. Enhance user satisfaction and engagement with our expertly designed digital solutions." }
  ]
  const UXResearchVlue = [
    { V1: "50+", Name: "UX/UI projects delivered" },
    { V1: "16+", Name: "Industry served" },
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
