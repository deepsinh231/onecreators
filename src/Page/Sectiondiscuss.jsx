import React from 'react'
import { Button ,Container} from '../Componet/index';

export default function Sectiondiscuss() {
    return (
        <>
            <div className="w-full bg-black py-9 lg:py-20">
                <Container className="text-white">
                    <h2 className='Looking-front pb-1 font-bold text-wrap leading-snug'>Looking to discuss a project?</h2>
                    <p className='text-xl font-medium pb-4'>Building your vision with our expertise.</p>
                    <div className="pt-6">
                        <Button className="">Let's talk</Button>
                    </div>

                </Container>
            </div>
        </>
    )
}
