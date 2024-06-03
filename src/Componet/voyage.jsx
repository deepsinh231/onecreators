import React from 'react'
import { Link } from 'react-router-dom'

export default function Voyage({
    to = "#",
    title,
    img
}) {
    return (
        <div className="">
            <Link to={to} title={title} className='blur-11'>
                <img loading="lazy" className="h-full" title={title} src={window.location.origin + img} alt={title} />
            </Link>
        </div>
    )
}
