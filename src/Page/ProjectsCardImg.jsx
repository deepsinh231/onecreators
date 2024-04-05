import React from 'react'
import { Container } from '../Componet'


export default function ProjectsCardImg({ img }) {
    return (
        <Container className="sm:py-20 py-10">
            <div>
                <img className='w-full' src={window.location.origin + `/projects/${img}`} alt={img} />
            </div>
        </Container>
    )
}
