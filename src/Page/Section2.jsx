import React from 'react'

export default function Section2() {
    return (
        <div className="dark:bg-black py-16 bg-white">
            <div className="container">
                <div className="md:w-5/6 w-full mb-6">
                    <h1 className='dark:text-white py-2 stext-black Looking-front font-bold leading-tight'>Design & technology solutions for startups & enterprises</h1>
                    <p className='text-lg md:text-xl font-normal md:w-3/4 w-full pb-4 dark:text-white text-black'>We deliver sustainable and futuristic design and technology
                        solutions for startups and Enterprises.</p>
                </div>
                <div className="flex md:flex-row flex-col justify-between md:w-3/4 w-full text-center">
                    <div class="flex flex-col py-4 md:p-0">
                        <dt class="mb-2 text-2xl dark:text-white sm:text-5xl  font-bold ">2100+</dt>
                        <dd class="text-black md:pt-1 font-semibold text-base dark:text-Darkgrye-2">Projects delivered</dd>
                    </div>
                    <div class="flex flex-col py-4 md:p-0">
                        <dt class="mb-2 text-2xl dark:text-white sm:text-5xl font-bold ">16+</dt>
                        <dd class="text-black md:pt-1 font-semibold text-base dark:text-Darkgrye-2">Industry served</dd>
                    </div>
                    <div class="flex flex-col py-4 md:p-0">
                        <dt class="mb-2 text-2xl dark:text-white sm:text-5xl font-bold ">8+</dt>
                        <dd class="text-black md:pt-1 font-semibold text-base dark:text-Darkgrye-2">Awards</dd>
                    </div>
                </div>
            </div >
        </div >
    )
}
