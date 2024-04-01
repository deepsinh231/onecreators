import React from 'react'
import { Container, LineRed, Button } from './'

export default function ServiceHed({
    HedServishname,
}) {
    return (
        <Container>
            <div className="lg:py-28 md:py-32 sm:py-20 py-[34px]">
                <LineRed />
                <h3 className='dark:text-white md:text-[45px] sm:text-[34px] text-2xl
             font-extrabold 
             lg:leading-[55px] md:leading-[50px] sm:leading-[39px]
               mb-[6px] pt-3 sm:pt-7 pb-1
                lg:w-[60%] w-full sm:w-1/2 md:w-2/3'>{HedServishname[0]["HedConts"]}</h3>
                <p className='dark:text-white lg:text-xl lg:w-4/5 '>{HedServishname[0]["pregrs"]}</p>
                <div className="pt-10">
                    <Button />
                </div>
            </div>
        </Container>
    )
}
