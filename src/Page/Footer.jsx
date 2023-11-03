import React from 'react'
import { Foterlink } from '../Data/Date';
function Footer() {
    const Datekey = []
    for (let index = 0; index < Foterlink.length; index++) {
        Datekey.push(Object.keys(Foterlink[index]))
    }
    return (
        <>
            <footer className="dark:bg-black bg-white">
                <div className="container m-auto">
                    <div className="mx-auto w-10/12 max-w-screen-xl">
                        <div className="grid grid-cols-1 gap-10 px-4 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2">
                            <div>
                                <div className="border-l-2 border-l-200 border-l-Darkgrye-1">
                                    <h2 className="mb-9 w-1/2 ml-3 text-xl font-bold dark:text-white capitalize text-black">Design solution</h2>
                                </div>
                                <ul className="ml-3 dark:text-Darkgrye-3 text-Darkgrye-2 font-light">
                                    <li className="mb-4">
                                        <a href="#" className="pxl-link hover:ml-3 py-2">UX Research</a>
                                    </li>
                                    <li className="mb-4">
                                        <a href="#" className="pxl-link hover:ml-3 py-2">UX / UI Design</a>
                                    </li>
                                    <li className="mb-4">
                                        <a href="#" className="pxl-link hover:ml-3 py-2">Design Audit</a>
                                    </li>
                                    <li className="mb-4">
                                        <a href="#" className="pxl-link hover:ml-3 py-2">Usability Testing</a>
                                    </li>
                                </ul>
                            </div>
                            <div>
                                {
                                    Foterlink.map((id, key) => (
                                        <>
                                            <div key={key} className="border-l-2 border-l-200 border-l-Darkgrye-1">
                                                <h2 className="mb-9 w-1/2 ml-3 text-xl font-bold dark:text-white capitalize text-black">
                                                    {Datekey[key]}</h2>
                                            </div>
                                            <ul className="ml-3 dark:text-Darkgrye-3 text-Darkgrye-2 font-light">
                                                {Foterlink[key][Datekey[key]].map((keys, id) => (
                                                    <li className="mb-4">
                                                        <a href={keys["link"]} className="pxl-link hover:ml-3 py-2">{keys["Name"]}</a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    ))

                                }

                            </div>

                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer