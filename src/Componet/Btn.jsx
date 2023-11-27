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
    return (<a href={href} type={type} className={`btn-proime-1  px-11 py-3 text-base font-bold border-2 border-Darkgrye-1 ${bgcolor} ${textcolor} ${className}`} {...props}>
        <span>{children}</span>
    </a>)
};


