import React from 'react'
import { Container, Voyage } from '../Componet'

export default function Crafting() {
    return (
        <div className="dark:bg-black pt-10 md:pt-[5rem] lg:pb-28   bg-white">
            <Container className='lg:mb-10'>
                <div className="md:w-5/6 lg:mb-6 mb-0">
                    <h1 className='dark:text-white py-2 md:w-2/3 stext-black Looking-front font-bold leading-tight'>Crafting success through our voyage</h1>
                    <p className='text-lg md:text-xl font-normal md:w-2/3 pb-4 dark:text-white text-black'>We worked on how our processes have been implemented in all the projects.</p>
                </div>
                <div className="lg:pt-10 pt-7 md:w-5/6 sm:w-2/3 w-full ">
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:sm:grid-cols-3 gap-2 sm:gap-4 md:gap-5 lg:gap-8 ">
                        <Voyage href="#" title="Application devlopment" img="/Ninos-app-thum-22.webp" />
                        <Voyage href="#" title="Application devlopment" img="/Music-App.webp" />
                        <Voyage href="#" title="Application devlopment" img="/Thum-3.webp" />
                        <Voyage href="#" title="Application devlopment" img="/Ninos-app-thum-2.webp" />
                        <Voyage href="#" title="Application devlopment" img="/650px.webp" />
                        <Voyage href="#" title="Application devlopment" img="/Thum-2.webp" />
                    </div>
                    <p className="font-normal overflow-hidden pb-1 pt-8 text-lg  text-Darkgrye-1">
                        <a className='hover-read pb-1 inline-block' href="#">View all</a></p>
                </div>
            </Container>
        </div>
    )
}
