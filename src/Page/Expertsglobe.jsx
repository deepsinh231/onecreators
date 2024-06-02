import React from 'react'
import { Container } from '../Componet'
import Youtube from 'react-lazyload-youtube'
import 'react-lazyload-youtube/dist/index.css'


export default function Expertsglobe() {
    return (

        <div className="bg-black lg:pt-16 lg:pb-28 pt-10 pb-6">
            <Container>
                <div className="xl:w-3/4 mb-6 w-full">
                    <h1 className='text-white py-3 md:w-5/6 stext-black Looking-front font-bold leading-tight'>Trusted by the experts over the globe</h1>
                    <p className='text-lg md:text-xl  font-normal pb-4 text-white '>Our expertise speaks for itself.</p>
                </div>
                <div className="pt-6 pb-6">
                    <iframe loading='lazy' className='w-full youtub-v-h' src="https://www.youtube.com/embed/Q9igWMveQUk?si=nkD0Z4nUwVXhR_0M" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"></iframe>
                </div>
            </Container>
        </div>
    )
}
