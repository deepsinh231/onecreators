import React from 'react';
import { Container, Swiper_Servi } from '../Componet';


export default function Services() {
    return (
        <div className="bg-black py-16 overflow-hidden">
            <Container>
                <div className="mb-6">
                    <h1 className='text-white py-2 stext-black Looking-front font-bold leading-tight'>Our services</h1>
                    <p className='text-lg md:text-xl font-normal pb-4 text-white '>We offer a complete spectrum of services.</p>
                </div>
            </Container>
            <div className='relative w-[1300px] 2xl:left-[22%] xl:left-[16%] lg:left-[6%] md:left-[3%] sm:left-[15px] left-[15px] cursor-grab'>
                <Swiper_Servi />
            </div>
        </div>
    )
}


