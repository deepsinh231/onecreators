import React from 'react'

export default function Button({
    children,
    className = '',
    type = "button",
    bgcolor = "bg-Darkgrye-1",
    textcolor = "text-white",
    href = "#",
    ...props
}) {
    return (<a href={href} type={type} className={`px-11 py-3 text-base  ${bgcolor} ${textcolor} ${className}`} {...props}>
        <span>{children}</span>
    </a>)
};


