import React from 'react'

export default function DataClients({
    title,
    pareg
}) {
    return (
        <div className="md:w-5/6 w-full mb-6 md:mb-9">
            <h1 className='dark:text-white py-2 stext-black Looking-front1 font-bold leading-tight'>{title}</h1>
            <p className='text-lg md:text-xl font-normal md:w-3/4 w-full pb-4 dark:text-white text-black'>{pareg}</p>
        </div>
    )
}
