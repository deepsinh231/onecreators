import React from 'react'

export default function Container({
    className,
    children,
    px10="lg:pl-[35px] pl-5 pr-5"
}) {
    return (
        <div className={`containers ${px10} mx-auto ${className}`}>{children}</div>
    )
}
