import React from 'react'
import { Container } from '../Componet'

export default function Line_PO({ className, color = "#817F7F" }) {
    return (
        <Container>
            <span className={`${className} bg-[${color}] w-full h-[1px] inline-block`}></span>
        </Container>
    )
}