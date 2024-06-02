import React from 'react'
import Container from './Container'

export default function Ourethics({
    UXResearchS, OurethicsData,
    smgridcols = "sm:grid-cols-3"
}) {
    return (
        <div className="bg-black py-8 lg:py-20">
            <Container className="sm:pb-4">
                {UXResearchS && UXResearchS.map(key => (
                    <div key={key["HedResearch"]} className="md:w-[90%] w-full mb-6 md:mb-9">
                        <h1 className='text-white py-2 stext-black Looking-front1 font-bold leading-tight'>{key["HedResearch"]}</h1>
                        <p className='text-lg md:text-xl font-normal w-full pb-4 text-white '>{key["PerResearch"]}</p>
                    </div>
                ))}
                {OurethicsData && <div className={`grid ${smgridcols} grid-cols-1 gap-9 `}>
                    {OurethicsData && OurethicsData.map((key, id) => (
                        <div key={key["Ourethics_Name"]} className="flex flex-col py-4 md:p-0">
                            <dt className='w-16 py-3 mx-auto md:mx-0'><img loading="lazy" className='w-full' src={window.location.origin + key["Ourethics_img"]} alt={key["Ourethics_Name"]} /></dt>
                            <dt className="mb-2 text-[30px] text-center text-white  font-bold md:text-left">{key["Ourethics_Name"]}</dt>
                            <dd className={`${id ? "" : "sm:w-4/5"} text-white md:pt-1  text-center md:text-left w-full text-base `}>{key["Ourethics_Data"]}</dd>
                        </div>
                    ))}
                </div>}
            </Container >
        </div>
    )
}
