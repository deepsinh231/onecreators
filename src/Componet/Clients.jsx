import React from 'react'
import { Container, BandSlider, DataClients } from '../Componet';


export default function Clients() {
    return (
        <div className="dark:bg-black pb-8 lg:pb-16 bg-white">
            <Container>
                <DataClients title={"Clients who trusted us"} pareg={"Who speaks from outside."} />
                <BandSlider />
            </Container >
        </div >
    )
}
