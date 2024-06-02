import React from 'react'
import Container from './Container'

export default function BoxServices({
    BoxServicesData,
    className = "pb-10",
    className2 = "sm:pb-10 pb-6",
    gridcols = "grid-cols-2",
    mdgridcol3 = "md:grid-cols-3",
    more

}) {
    return (
        <Container>
            <div className={`grid w-full sm:w-11/12 ${mdgridcol3} ${gridcols} ${className} grid-cols-2 gap-5`}>
                {BoxServicesData && BoxServicesData.map((key) => (
                    <div key={key["Titale_name"]} className={`BoxServices_Hover pt-3 sm:pb-10 pb-6 ${className2} sm:px-10 px-3 flex flex-col`}>
                        <div className="w-20 mx-auto sm:mx-0">
                            <img loading="lazy" src={window.location.origin + `/Services_tailored/${key["Icon_Name"]}`} className=' w-full' alt={key["Titale_name"]} />
                        </div>
                        <h2 className='text-base text-center sm:text-left sm:text-xl sm:font-bold font-semibold pt-14'>{key["Titale_name"]}</h2>
                    </div>

                ))}
                {more
                    &&
                    <div className="flex justify-center items-center">
                        <h3 className='dark:text-[#CECECE] text-[#CECECE] md:text-start text-center text-lg md:text-xl my-6 font-semibold'>{more}</h3>
                    </div>
                }
            </div>
        </Container>
    )
}
