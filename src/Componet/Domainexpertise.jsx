import React from 'react'
import { MdOutlinePrecisionManufacturing } from "react-icons/md";


export default function Domainexpertise({
    img,
    Name,
    more,
    iconcata="hidden",
    hideen


}) {
    return (
        <>
            {img
                &&
                <div className="flex items-center">
                    <MdOutlinePrecisionManufacturing className={`${iconcata} w-9 md:m-0 mx-auto h-12 text-[#fb7a7f]`} />
                    <img loading="lazy" className={`w-9 md:m-0 mx-auto h-12 ${hideen}`} src={window.location.origin + img} alt={Name} />
                    <h3 className={`dark:text-white pl-3 md:text-start text-center font-normal higt-leading text-sm  md:text-xl my-6`}>{Name}</h3>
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
