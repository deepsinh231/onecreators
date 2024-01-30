
import React from 'react'
import { IoIosArrowUp } from "react-icons/io";
import { Foterlink, Hedarlink } from '../Data/Date';
import { Container } from '../Componet';

export default function Navbar() {
    const Datekey = []
    for (let index = 0; index < Foterlink.length; index++) {
        Datekey.push(Object.keys(Foterlink[index]))
    }
    const Datekey2 = []
    for (let index = 0; index < Hedarlink.length; index++) {
        Datekey2.push(Object.keys(Hedarlink[index]))
    }

    return (
        <>
            <header id="header-nav" className='bg-black z-50 relative'>
                <Container className="px-1">
                    <div className="flex items-center  py-6 justify-between">
                        <div className="">
                            <a href="#">
                                <img className="h-12 w-auto" src={window.location.origin + '/Logo-light.png'} alt="" />
                            </a>
                        </div>

                        <main className="main-class text-white md:block hidden">
                            <ul>
                                <li className="inline-block hovar-drop-nav">
                                    <a className="px-4 py-10 hover:text-Darkgrye-1 text-base font-medium" href="#">Company <IoIosArrowUp className='inline-block navlogo' /></a>
                                    <div className="data-class-list dark:bg-slate-900 dark:text-white text-black bg-white">
                                        <Container className="px-6 grid grid-cols-1 gap-10 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2">
                                            {
                                                Foterlink.map((id, key) => (
                                                    <div key={key}>
                                                        <div className="">
                                                            <h2 className="mb-9 ml-3 text-xl font-medium dark:text-white capitalize text-Darkgrye-7">
                                                                {Datekey[key]}</h2>
                                                        </div>
                                                        <ul className="ml-3 dark:text-Darkgrye-3 text-Darkgrye-8 font-light">
                                                            {Foterlink[key][Datekey[key]].map((keys, id) => (
                                                                <li key={id} className="mb-4 py-1">
                                                                    <a href={keys["link"]} className="pxl-links hover:ml-3 font-medium text-sm py-2">{keys["Name"]}</a>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div >
                                                ))
                                            }
                                        </Container>
                                    </div>
                                </li>
                                <li className="inline-block hovar-drop-nav">
                                    <a className="px-4 py-10 hover:text-Darkgrye-1 text-base font-medium" href="#">Service <IoIosArrowUp className='inline-block navlogo' /></a>
                                    <div className="data-class-list dark:bg-slate-900 dark:text-white text-black bg-white">
                                        <div className="grid grid-cols-1 gap-10 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2">
                                            {
                                                Foterlink.map((id, key) => (
                                                    <div key={key}>
                                                        <div className="">
                                                            <h2 className="mb-9 ml-3 text-xl font-medium dark:text-white capitalize text-Darkgrye-7">
                                                                {Datekey[key]}</h2>
                                                        </div>
                                                        <ul className="ml-3 dark:text-Darkgrye-3 text-Darkgrye-8 font-light">
                                                            {Foterlink[key][Datekey[key]].map((keys, id) => (
                                                                <li key={id} className="mb-4 py-1">
                                                                    <a href={keys["link"]} className="pxl-links hover:ml-3 font-medium text-sm py-2">{keys["Name"]}</a>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div >
                                                ))
                                            }
                                        </div>
                                    </div>
                                </li>
                                <li className="inline-block"><a className="p-4 hover:text-Darkgrye-1 text-base font-medium" href="#">Projects</a>
                                </li>
                                <li className="inline-block"><a className="p-4 hover:text-Darkgrye-1 text-base font-medium" href="#">Let’s talk</a>
                                </li>
                            </ul>
                        </main>
                        <div className=""></div>
                        <div className=""></div>
                        <div className=""></div>
                        <div className=""></div>
                        <div className=""></div>
                        <div className=""></div>
                        <div className=""></div>
                        <label className="hamburger">
                            <input id='input-nav' type="checkbox" />
                            <svg viewBox="0 0 32 32">
                                <path className="line line-top-bottom"
                                    d="M27 10 13 10C10.8 10 9 8.2 9 6 9 3.5 10.8 2 13 2 15.2 2 17 3.8 17 6L17 26C17 28.2 18.8 30 21 30 23.2 30 25 28.2 25 26 25 23.8 23.2 22 21 22L7 22">
                                </path>
                                <path className="line" d="M7 16 27 16"></path>
                            </svg>
                        </label>
                    </div>
                </Container>
            </header>
        </>
    )
}
