
import React, { useRef } from 'react'
import { IoIosArrowUp } from "react-icons/io";
import { FaTimes, FaBars } from "react-icons/fa";
import { Foterlink, Hedarlink } from '../Data/Date';
import { Container } from '../Componet';



export default function Navbar() {
    const navRef = useRef();

    const showNavbar = () => {
        navRef.current.classList.toggle(
            "responsive_nav"
        );
    };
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
                                <img className="h-10 w-auto" src={window.location.origin + '/Logo-light.png'} alt="" />
                            </a>
                        </div>

                        <main className="main-class text-white md:block hidden">
                            <ul>
                                <li className="inline-block hovar-drop-nav">
                                    <a className="px-4 py-10 hover:text-Darkgrye-1 text-sm font-medium" href="#">Company <IoIosArrowUp className='inline-block navlogo' /></a>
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
                                    <a className="px-4 py-10 hover:text-Darkgrye-1 text-sm font-medium" href="#">Service <IoIosArrowUp className='inline-block navlogo' /></a>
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
                                <li className="inline-block"><a className="p-4 hover:text-Darkgrye-1 text-sm font-medium" href="#">Projects</a>
                                </li>
                                <li className="inline-block"><a className="p-4 hover:text-Darkgrye-1 text-sm font-medium" href="#">Let’s talk</a>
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
                        <div className="Navtog">
                            <nav className='navtogs' ref={navRef}>
                                <a href="/#">Home</a>
                                <a href="/#">My work</a>
                                <a href="/#">Blog</a>
                                <a href="/#">About me</a>
                                <button
                                    className="nav-btn nav-close-btn"
                                    onClick={showNavbar}>
                                    <FaTimes />
                                </button>
                            </nav>
                            <button
                                className="nav-btn"
                                onClick={showNavbar}>
                                <FaBars />
                            </button>
                        </div>
                    </div>
                </Container>

            </header>
        </>
    )
}
