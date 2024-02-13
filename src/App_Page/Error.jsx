import React from 'react'
import { Button, Container } from '../Componet'


export default function Error() {
    return (
        <Container>
            <div className="py-5 text-center">
                <div className="max-w-96 mx-auto">
                    <img src={window.location.origin + "/img-404.png"} className='w-full' />
                </div>
                <h3 className='md:text-5xl sm:text-3xl text-xl font-bold py-8'>Page Not Found!</h3>
                <h3 className='sm:text-[17px]'>We are sorry to say that our page is not found!</h3>
                <div className="md:pt-20 pt-10"></div>
                <Button to="/">Go Home</Button>
            </div>
        </Container>
    )
}
