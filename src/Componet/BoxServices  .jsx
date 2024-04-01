import React from 'react'
import Container from './Container'

export default function BoxServices({
    BoxServicesData,
    className = "pb-10",
    gridcols = "grid-cols-2",
    mdgridcol3 = "md:grid-cols-3"

}) {
    return (
        <Container>
            <div className={`grid ${mdgridcol3} ${gridcols} ${className} grid-cols-2 gap-5`}>
                {BoxServicesData && BoxServicesData.map((key) => (
                    <div key={key["Titale_name"]} className="BoxServices_Hover pt-2 pb-10 px-10 flex flex-col">
                        <div className="w-20">
                            <img src={window.location.origin + `/Services_tailored/${key["Icon_Name"]}`} className=' w-full' alt={key["Titale_name"]} />
                        </div>
                        <h2 className='text-xl font-bold pt-14'>{key["Titale_name"]}</h2>
                    </div>

                ))}
            </div>
        </Container>
    )
}
