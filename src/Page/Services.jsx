import React from 'react';
import { Container, IconHover, Swiper_Servi } from '../Componet';
import { Link } from 'react-router-dom';


export default function Services() {
    return (
        <div className="bg-black md:pb-24 pb-[4.5rem] sm:pt-18 pt-10  overflow-hidden">
            <Container className="">
                <div className="mb-6">
                    <h1 className='text-white py-2 stext-black Looking-front font-bold leading-tight'>Our services</h1>
                    <p className='text-lg md:text-xl font-normal md:pb-10 pb-4 text-white '>We offer a complete spectrum of services.</p>
                </div>
                <Swiper_Servi />
                <p className="font-normal overflow-hidden pb-1 pt-10 text-lg  text-Darkgrye-1">
                    <Link className='pb-1 doorhover flex items-center' to="/projects">
                        <IconHover />
                        View all services
                    </Link></p>
            </Container>
        </div>
    )
}


