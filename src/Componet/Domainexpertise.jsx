import React from 'react'

export default function Domainexpertise({
    img,
    Name
}) {
    return (
        <div>
            <img className="w-16 h-12" src={window.location.origin + img} alt={Name} />
            <h3 className='dark:text-white md:text-xl my-6 font-semibold'>{Name}</h3>
        </div>
    )
}
