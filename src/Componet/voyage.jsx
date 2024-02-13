import React from 'react'
import { Link } from 'react-router-dom'

export default function Voyage({
    to = "#",
    title,
    img
}) {
    return (
        <div>
            <Link to={to} title={title} className='blur-11'>
                <img className="h-full" title={title} src={window.location.origin + img} alt={title} />
            </Link>
        </div>
    )
}
