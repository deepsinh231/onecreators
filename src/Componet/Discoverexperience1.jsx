import React from 'react'
import Container from './Container'

export default function Discoverexperience1({
    HedContdata, UxresearchData, nameOfOs
}) {
    return (
        <Container>
            <div className="md:pb-10 pb-10">
                {HedContdata && HedContdata.map(key => (
                    <div key={key["HedCont"]} className="md:w-5/6 w-full mb-1 md:mb-9">
                        <h1 className='dark:text-white py-2 lg:w-[87%] w-full stext-black Looking-front1 font-bold leading-tight'>{key["HedCont"]}</h1>
                        <p className='text-lg md:text-xl pt-3 font-normal   w-full  dark:text-white text-black'>{key["pregr"]}</p>
                        <p className='text-lg md:text-xl font-normal  w-full pb-4 dark:text-white text-black'>{key["pregr2"]}</p>
                    </div>
                ))}
                <div className="grid md:grid-cols-2 grid-cols-1 md:gap-y-16 gap-y-7 md:gap-x-10">
                    {UxresearchData && UxresearchData.map(key => (
                        <div key={key["Heduser"]} className="">
                            <h4 className='md:text-[26px] text-[24px] font-bold'>{key["Heduser"]}</h4>
                            <p className='text-base font-normal pt-2'>{key["Paruser"]}</p>
                        </div>
                    ))}
                </div>

                <div className='flex flex-wrap lg:w-[90%] justify-between'>
                    {nameOfOs && nameOfOs.map(key => (
                        <h3 className='md:text-5xl sm:text-4xl text-4xl w-full md:w-auto text-center py-5 md:py-0 transition duration-150 ease-out hover:ease-in font-black text-[#BFBFBF] hover:text-Darkgrye-1' key={key}>{key}</h3>
                    ))}
                </div>
            </div >
        </Container>
    )
}
