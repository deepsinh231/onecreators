import React, { useState } from 'react'
import { Our_team_Photo } from '../Data/Date'
import Container from './Container'

export default function OurteamPhoto() {
    const [photo, setphoto] = useState(null)

    return (
        <Container className="md:pb-28 pb-10">
            <div className='grid hover-img-click grid-cols-2 sm:grid-cols-3 md:grid-cols-4'>
                {Our_team_Photo && Our_team_Photo.map((file) => (
                    <div key={file["name"]} onClick={() => setphoto(file)} className="data-img">
                        <img loading="lazy" className='w-full' src={window.location.origin + file["url"]} alt={file["name"]} />
                    </div>
                ))}
            </div>
            {
                photo
                &&
                <div className="center-img " style={{ display: photo ? "block" : "none" }} onClick={() => setphoto(null)}>
                    <button className='btn-close-img' onClick={() => setphoto(null)}>&times;</button>
                    <div className='img-class'>
                        <img loading="lazy" src={window.location.origin + photo["url"]} className='max-w-[700px] h-auto' alt={photo["name"]} />
                    </div>
                </div>
            }
        </Container>
    )
}
