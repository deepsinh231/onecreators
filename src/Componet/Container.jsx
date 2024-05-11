import React from 'react'

export default function Container({
    className,
    children
}) {
    return (
        <div className={`containers  mx-auto ${className}`}>{children}</div>
    )
}
