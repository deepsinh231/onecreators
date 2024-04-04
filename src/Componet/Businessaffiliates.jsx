import React from 'react'
import Container from './Container'

export default function Businessaffiliates({
    Data_tbl
}) {

    return (
        <Container className="md:pb-28 pb-10">
            {Data_tbl && Data_tbl.map((data) => (
                <div key={data["HedResearch"]} className="flex justify-between py-2 sm:py-5 sm:w-[83%] w-full flex-wrap gap-3">
                    <h1 className='sm:w-[20%] text-[22px] font-bold w-full'>{data["HedResearch"]}</h1>
                    <p className='sm:w-[65%] text-base w-full'>{data["PerResearch"]}</p>

                </div>
            ))}
        </Container>
    )
}
