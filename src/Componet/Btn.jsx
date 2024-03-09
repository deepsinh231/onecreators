import React from 'react'
import { Link } from 'react-router-dom'

export default function Button({
    children="Let's talk",
    className = '',
    type = "button",
    bgcolor = "bg-Darkgrye-1",
    textcolor = "text-white",
    to = "/lets-talk/",
    ...props
}) {
    return (<Link to={to} type={type} className={`btn-proime-1  px-11 py-3 text-base font-bold border-2 border-Darkgrye-1 ${bgcolor} ${textcolor} ${className}`} {...props}>
        <span>{children}</span>
    </Link>)
};


