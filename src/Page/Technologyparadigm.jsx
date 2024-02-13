import React from 'react'
import { Card1, Container } from '../Componet'

export default function Technologyparadigm() {
    return (
        <>
            <div className="dark:bg-black md:pb-24 pb-12 md:pt-16 pt-10 bg-white">
                <Container>
                    <div className="md:w-5/6 mb-6">
                        <h1 className='dark:text-white py-2 stext-black Looking-front font-bold leading-tight'>Stay ahead of technology paradigm shift</h1>
                        <p className='text-lg md:text-xl font-normal sm:w-1/2 w-full md:w-full pb-4 dark:text-white text-black'>Discovering our culture, research methods, and design philosophy.</p>
                    </div>
                    <div className="md:w-5/6">
                        <Card1
                            img="/Designs-for-lasting-impact.webp"
                            alt="OC-Design"
                            tage="BLOG"
                            Titeal="Designs for lasting impact"
                            peregrf="In a world where design saturates every facet of our lives, standing out amidst the sea of visuals is no longer 
                            a luxury but a necessity."
                            a='Read blog'
                            to='/designs-for-lasting-impact' />
                        <Card1
                            img="/Merging-reality-and-digital-fantasy.webp"
                            alt="XR OC"
                            tage="WHITE PAPER"
                            Titeal="Merging reality and digital fantasy"
                            peregrf="Delve into a realm where reality converges with the digital, crafting immersive experiences that captivate and transform. "
                            a='Read paper'
                            to='/merging-reality-and-digital-fantasy' />
                    </div>
                </Container>
            </div>
        </>
    )
}
