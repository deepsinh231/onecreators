import React from 'react'
import { Container, ServiceHed, Swiper_Servi_2, Discoverexperience, Research, CroSS, Clients, Mobtailored, BoxServices } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Webapplication() {
    const HedServishname = [
        {
            HedConts: "Web application development services",
            pregrs: `ONE CREATORS delivers top-quality web app development. Custom solutions to fit your needs, budget, and timeline. Trust us for a reliable and efficient online presence.`
        }
    ]
    const HedContdata = [
        {
            HedCont: "Transforming ideas into powerful web applications with us",
            pregr: `We offers a comprehensive range of web application development services to cater to your specific needs.`
        }
    ]
    const UxresearchData = [
        { Heduser: "Custom web applicatio", Paruser: "We create custom web apps from scratch to match your business needs." }
        , { Heduser: "Responsive web design", Paruser: "We create responsive web interfaces for a seamless user experience on all devices." }
        , { Heduser: "Front-end development", Paruser: "We skillfully implement HTML, CSS, and JavaScript to create visually appealing and interactive interfaces." }
        , { Heduser: "Back-end development", Paruser: "Our experts manage server-side programming and databases for robust web app functionality." }
        , { Heduser: "E-commerce development", Paruser: "We excel in creating feature-rich online stores with secure payment gateways and efficient inventory management." }
        , { Heduser: "CMS development", Paruser: "We design intuitive CMS solutions for easy content creation and management." }
        , { Heduser: "API integration", Paruser: "Our developers integrate third-party APIs to expand your web app’s capabilities." }
        , { Heduser: "Testing and quality assurance", Paruser: "We rigorously test and optimize your web application for bug-free performance." }
        , { Heduser: "Maintenance and support", Paruser: "Our team offers ongoing support, updates, and maintenance for secure and smooth web app operation." }
        , { Heduser: "Security and performance optimization", Paruser: "We ensure robust security and optimized performance for exceptional user experiences." }
    ]
    const HedContdata1 = [
        {
            HedCont: "Custom web app development tailored to your requirements",
            pregr: `At ONE CREATORS, we transform app design to enhance user experience. Our experienced developers craft secure and scalable apps for diverse industries.`,
        }
    ]
    const BoxServicesData = [
        { Titale_name: "Cross-platform App Development Services", Icon_Name: "Cross-platform.png" },
        { Titale_name: "Native App Development Services", Icon_Name: "Native-App.png" },
        { Titale_name: "Wearable App Development Services", Icon_Name: "Wearable-App.png" },
        { Titale_name: "Progressive Web App Development Services", Icon_Name: "Progressive_Web.png" },
        { Titale_name: "UI/UX Design Services", Icon_Name: "Cross_platform.png" },
        { Titale_name: "Hire Expert Mobile App Developers", Icon_Name: "Hire_Expert.png" },
    ]

    const UXResearch = [
        {
            HedResearch: "Why choose ONE CREATORS for web application development?",
            PerResearch: "ONE CREATORS doesn’t just develop applications, we craft experiences that enhance your digital footprint and elevate your business to new heights."
        }
    ]
    const UXResearchVlue = [
        { V1: "200+", Name: "web applications developed" },
        { V1: "16+", Name: "Industry served" },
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
            <Mobtailored HedContdata1={HedContdata1} />
            <BoxServices BoxServicesData={BoxServicesData} />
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
