import React from 'react'

export default function Domainexpertise({
    img,
    Name,
    more
    
}) {
    return (
        <>
            {img
                &&
                <div className="">
                    <img className="w-16 md:m-0 mx-auto h-12" src={window.location.origin + img} alt={Name} />
                    <h3 className='dark:text-white md:text-start text-center text-sm md:text-xl my-6 font-semibold'>{Name}</h3>
                </div>
            }
            {more
                &&
                <div className="">
                    <h3 className='dark:text-[#CECECE] text-[#CECECE] md:text-start text-center text-sm md:text-xl my-6 font-semibold'>{more}</h3>
                </div>
            }

        </>
    )
}
