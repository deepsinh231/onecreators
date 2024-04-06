import React from 'react'
import { Container } from '../Componet'


export default function ProjectsCardImg(
    {
        img,
        className = "sm:py-20 py-10",
        img_class = "w-full"
    }) {
    return (
        <Container className={`${className}`}>
            <div>
                <img className={`${img_class}`} src={window.location.origin + `${img}`} alt={img} />
            </div>
        </Container>
    )
}
