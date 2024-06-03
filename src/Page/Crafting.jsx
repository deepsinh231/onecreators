import React from 'react'
import { Container, IconHover, Voyage } from '../Componet'
import { Link } from 'react-router-dom'

export default function Crafting() {
    return (
        <div className="dark:bg-black pt-10 md:pt-[5rem] lg:pb-16   bg-white">
            <Container className='lg:mb-10'>
                <div className="md:w-5/6 lg:mb-6 mb-0">
                    <h1 className='dark:text-white py-2 md:w-2/3 stext-black Looking-front font-bold leading-tight'>Crafting success through our voyage</h1>
                    <p className='text-lg md:text-xl font-normal md:w-2/3 pb-4 dark:text-white text-black'>We worked on how our processes have been implemented in all the projects.</p>
                </div>
                <div className="lg:pt-10 pt-7 md:w-5/6 sm:w-2/3 w-full ">
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:sm:grid-cols-3 x gap-2 sm:gap-3 md:gap-3 lg:gap-3 ">
                        <Voyage to="/portfolio/ninos-preschool" title="Application devlopment" img="/Ninos-app-thum-22.webp" />
                        <Voyage to="/portfolio/my-bok" title="Application devlopment" img="/Music-App.webp" />
                        <Voyage to="/portfolio/united-care" title="Application devlopment" img="/Thum-3.webp" />
                        <Voyage to="/portfolio/astral-legends" title="Astral legends game devlopment" img="/Ninos-app-thum-2.webp" />
                        <Voyage to="/portfolio/czysty-foods-brand-product-design" title="Branding and product design" img="/650px.webp" />
                        <Voyage to="/portfolio/twpa-foods" title="Product design" img="/Thum-2.webp" />
                    </div>
                    <p className="font-normal overflow-hidden pb-1 pt-8 text-lg  text-Darkgrye-1">
                        <Link className="pb-1 flex w-[200px] doorhover items-center" to="/projects">
                            <IconHover />
                            View all projects
                        </Link>
                    </p>
                </div>
            </Container>
        </div>
    )
}
