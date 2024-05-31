import React from 'react'

export default function IconHover() {
    return (
        <div className='flex w-[32px]  relative mr-1'>
            <img src={window.location.origin + "/Icon/Icons-01.svg"} className='Icons-01' alt="" />
            <img src={window.location.origin + "/Icon/Icons-02.svg"} alt="" className='absolute arrow' />
        </div>
    )
}
