import React from 'react'
import { Button, Container } from '../Componet/index';

export default function Sectiondiscuss({
    discuss = "Looking to discuss a project?",
    Building = "Building your vision with our expertise.",
    Letstalkbtn = "Let's talk"
}) {
    return (
        <>
            <div className="w-full bg-black py-9 lg:py-20">
                <Container className="text-white">
                    <h2 className='Looking-front pb-1 font-bold text-wrap leading-snug'>{discuss}</h2>
                    <p className='text-xl font-medium pb-4'>{Building}</p>
                    <div className="pt-6">
                        <Button>{Letstalkbtn}</Button>
                    </div>

                </Container>
            </div>
        </>
    )
}
