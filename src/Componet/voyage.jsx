import React from 'react'

export default function Voyage({
    href = "#",
    title,
    img
}) {
    return (
        <div>
            <a href={href} title={title} className='blur-11'>
                <img className="lg:h-64 md:h-40 sm:h-64 h-full" title={title} src={window.location.origin + img} alt={title} />
            </a>
        </div>
    )
}
