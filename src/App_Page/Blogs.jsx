import React from 'react'
import { ServiceHed, Card1, Container } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Blogs() {
    const HedServishname = [
        {
            HedConts: "Insights and solutions for the modern era",
            pregrs: "Your guide to tech trends and solutions shaping modern businesses."
        }
    ]

    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" ButtonISTrue={true} className='sm:w-1/2 md:w-2/3 lg:w-[60%] w-full' HedServishname={HedServishname} />
            <div className="dark:bg-black md:pb-24 pb-12 md:pt-16 pt-10 bg-white">
                <Container>
                    
                    <div className="md:w-5/6">
                        <Card1
                            img="/Designs-for-lasting-impact.webp"
                            alt="OC-Design"
                            Titeal="Designs for lasting impact"
                            peregrf="In a world where design saturates every facet of our lives, standing out amidst the sea of visuals is no longer 
                            a luxury but a necessity."
                            a='Read blog'
                            to='/designs-for-lasting-impact' />
                        <Card1
                            img="/Elevating .webp"
                            alt="XR OC"
                            Titeal="Elevating UX in the Ai infused journey of digital innovation"
                            peregrf="In a world where AI isn’t just a tool, but a collaborator, we embrace the dynamic partnership of human ingenuity and AI’s computational prowess."
                            a='Read paper'
                            to='/aiinfusedjourney' />
                    </div>
                </Container>
            </div>
            <Sectiondiscuss />
        </>
    )
}
