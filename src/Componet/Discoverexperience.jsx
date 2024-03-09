import React from 'react'
import Container from './Container'

export default function Discoverexperience({
    HedContdata, UxresearchData
}) {
    return (
        <Container>
            <div className="md:py-16 py-10">
                {HedContdata.map(key => (
                    <div key={key["HedCont"]} className="md:w-5/6 w-full mb-1 md:mb-9">
                        <h1 className='dark:text-white py-2 lg:w-5/6 w-full stext-black Looking-front1 font-bold leading-tight'>{key["HedCont"]}</h1>
                        <p className='text-lg md:text-xl pt-3 font-normal lg:w-5/6  w-full pb-4 dark:text-white text-black'>{key["pregr"]}</p>
                    </div>
                ))}
                <div className="grid md:grid-cols-2 grid-cols-1 md:gap-y-16 gap-y-7 md:gap-x-20">
                    {UxresearchData.map(key => (
                        <div key={key["Heduser"]} className="">
                            <h4 className='md:text-[26px] text-[24px] font-bold'>{key["Heduser"]}</h4>
                            <p className='text-base font-normal pt-2'>{key["Paruser"]}</p>
                        </div>
                    ))}

                </div>
            </div >
        </Container>
    )
}
