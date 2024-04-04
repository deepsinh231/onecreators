import React from 'react'
import { ServiceHed, Card1, Container } from '../Componet'
import { Sectiondiscuss } from '../Page'

export default function Whitepapers() {
    const HedServishname = [
        {
            HedConts: "Dive into our whitepapers",
            pregrs: "Exploring the IT, gaming, and design frontier for enriched user experiences"
        }
    ]

    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full  md:w-1/2" ButtonISTrue={true} className='sm:w-1/2 w-full' HedServishname={HedServishname} />
            <div className="dark:bg-black md:pb-24 pb-12 md:pt-16 pt-10 bg-white">
                <Container>

                    <div className="md:w-5/6">
                        <Card1
                            img="/Merging.webp"
                            alt=""
                            Titeal="Merging reality and digital fantasy"
                            peregrf="Discover a fusion of reality and digital, crafting immersive experiences. This white paper explores the art, challenges, and strategies for engaging encounters."
                            a='Read blog'
                            to='/merging-reality-and-digital-fantasy' />
                        <Card1
                            img="/Next-Gen.webp"
                            alt="XR OC"
                            Titeal="Next-Gen user Interfaces beyond screens and clicks"
                            peregrf="UIs have evolved from command-line interfaces to graphical ones. Now, we’re entering a new era with next-gen UIs breaking conventions."
                            to='/aiinfusedjourney'
                            Publishsoon={true} />
                    </div>
                </Container>
            </div>
            <Sectiondiscuss />
        </>
    )
}
