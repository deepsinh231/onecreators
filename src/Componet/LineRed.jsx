import React from 'react'

export default function LineRed({
    className = "",
    heights = "h-[5px]"
}) {
    return (
        <div className={`${className} ${heights}  w-[76px] bg-[#eb1c24]`}></div>
    )
}
