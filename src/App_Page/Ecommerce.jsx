import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Ecommerce() {
    const HedServishname = [
        {
            HedConts: "e-Commerce development services",
            pregrs: `e-Commerce Excellence: Transforming online shopping for success. Join us for extraordinary outcomes.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Empowering e-commerce triumphs in the digital Sphere",
            pregr: `Unleash innovation and redefine online success with our revolutionary e-commerce development services.`, pregr2: ""
        }
    ]
    const UxresearchData = [
        { Heduser: "Online Store Creation", Paruser: "ONE CREATORS crafts custom online stores that amplify your brand’s success." }
        , { Heduser: "Responsive design mastery", Paruser: "Engage customers on all devices with seamless responsive designs." }
        , { Heduser: "Secure payment gateway integration", Paruser: "Secure transactions: We integrate safe payment gateways for smooth customer payments." }
        , { Heduser: "Intuitive user experience", Paruser: "Enhance user engagement and satisfaction with intuitive navigation and easy-to-use interfaces." }
        , { Heduser: "Product management", Paruser: "Simplify managing your product catalog, with tools for easy addition, editing, and removal of items." }
        , { Heduser: "Real-time inventory tracking", Paruser: "Stay in control of your stock levels with real-time inventory tracking to prevent stockouts and overstocks." }
        , { Heduser: "Third-party integration", Paruser: "Extend functionality by seamlessly integrating with third-party tools for CRM, marketing, analytics, and more." }
        , { Heduser: "Performance optimization", Paruser: "Maximize website speed and performance to ensure quick load times and optimal user experiences." }
        , { Heduser: "Ongoing support and maintenance", Paruser: "Stay worry-free with ongoing maintenance and responsive support to keep your online store running smoothly." }
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for eCommerce development?",
            PerResearch: "Drive online success for your brand with compelling visuals and powerful messaging that captivate your audience and set you apart in the competitive world of e-commerce."
        }
    ]
    const UXResearchVlue = [
        { V1: "10+", Name: "E-commerce applications delivered" },
        { V1: "14+", Name: "Animation awards" },
        { V1: "10+", Name: "Years of experience" },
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
