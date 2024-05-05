import React from 'react'
import { Container } from '../Componet'

export default function Line_PO({ className }) {
    return (
        <Container>
            <span className={`${className} bg-[#817F7F] w-full h-[1px] inline-block`}></span>
        </Container>
    )
}