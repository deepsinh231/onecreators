import React from 'react'
import { Card1 } from '../Componet'

export default function Expertsglobe() {
    return (

        <div className="bg-black py-16 ">
            <div className="container">
                <div className="md:w-3/5 mb-6">
                    <h1 className='text-white py-2 stext-black Looking-front font-bold leading-tight'>Trusted by the experts over the globe</h1>
                    <p className='text-lg md:text-xl font-normal pb-4 text-white '>Our expertise speaks for itself.</p>
                </div>
                <div className="Height-1">
                    <iframe  src="https://www.youtube.com/embed/Q9igWMveQUk?si=KX96BWFBlA5Q-svV" title="onecreators" allow="" className='w-full h-full' allowfullscreen></iframe>
                </div>
            </div>
        </div>
    )
}
