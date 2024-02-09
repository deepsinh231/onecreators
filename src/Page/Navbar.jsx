import React, { useRef } from 'react'
import { IoIosArrowUp } from "react-icons/io";
import { FaTimes, FaBars } from "react-icons/fa";
import { Foterlink, Hedarlink, CompanyOverview, CompanyOverview1 } from '../Data/Date';
import { GrFacebookOption, GrLinkedin, GrTwitter } from "react-icons/gr";



export default function Navbar() {
    const navRef = useRef();
    const showNavbar = () => {
        navRef.current.classList.toggle(
            "responsive_nav"
        );
    };
    const navRefs = useRef();
    const showNavbars = () => {
        navRef.current.classList.toggle(
            "responsive_navs"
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
    const Datekey3 = []
    for (let index = 0; index < CompanyOverview.length; index++) {
        Datekey3.push(Object.keys(CompanyOverview[index]))
    }


    return (
        <>
            <header id="header-nav" className='bg-black z-50 relative'>
                <div className="max-w-7xl pd-55 mx-auto">
                    <div className="flex items-center  py-6 justify-between">
                        <div className="">
                            <a href="#">
                                <img className="h-10 w-auto" src={window.location.origin + '/Logo-light.png'} alt="" />
                            </a>
                        </div>

                        <main className="main-class NavHideen text-white">
                            <ul>
                                <li className="inline-block hovar-drop-nav ">
                                    <a className="px-4 py-10 hover:text-Darkgrye-1 text-sm font-medium" href="#">Company <IoIosArrowUp className='inline-block navlogo' /></a>
                                    <div className="data-class-list dark:bg-slate-900 dark:text-white text-black bg-white">
                                        <div className="px-6 max-w-7xl mx-auto grid grid-cols-1 gap-10 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2">
                                            {
                                                CompanyOverview.map((id, key) => (
                                                    <div key={key}>
                                                        <div className="">
                                                            <h2 className="mb-9 ml-3 text-xl font-medium dark:text-white capitalize text-Darkgrye-7">
                                                                {Datekey3[key]}</h2>
                                                        </div>
                                                        <ul className="ml-3 dark:text-Darkgrye-3 text-Darkgrye-8 font-light">
                                                            {CompanyOverview[key][Datekey3[key]].map((keys, id) => (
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
                                <li className="inline-block hovar-drop-nav">
                                    <a className="px-4 py-10 hover:text-Darkgrye-1 text-sm font-medium" href="#">Service <IoIosArrowUp className='inline-block navlogo' /></a>
                                    <div className="data-class-list dark:bg-slate-900 dark:text-white text-black bg-white">
                                        <div className="grid max-w-7xl mx-auto grid-cols-1 gap-10 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2">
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
                        <div className="NavHideen"></div>
                        <div className="NavHideen"></div>
                        <div className="NavHideen"></div>
                        <div className="NavHideen"></div>
                        <div className="NavHideen"></div>
                        <div className="NavHideen"></div>
                        <div className="NavHideen"></div>
                        <div className="Navtog NavHideen">
                            <nav className='bg-white navtogs' ref={navRef}>
                                <div className="datacala"></div>
                                <div className="dtacal">
                                    <div className="flex px-28 flex-col pt-[6.4rem] justify-start">
                                        <img className='w-48 mr-auto ' src={window.location.origin + "/Asset-1.png"} alt="Logo" />
                                        <p className='pt-10 mr-auto w-4/5 text-[#666666] font-[Montserrat] text-lg'>One Creators has excelled in diverse design solutions, including game development, software, web, and mobile app development, advertising, and communication design since 2013</p>
                                        <div className="Manu-Cop text-start pt-8">
                                            <div >
                                                <ul className="mr-auto">
                                                    {
                                                        CompanyOverview1.map((key, id) => (
                                                            <li key={key["Name"]} className="mb-2 py-1">
                                                                <a href={key["link"]} className="hover:ml-3 transition-all 
                                                            transition-duration:200ms hover:text-Darkgrye-1 text-[26px] font-normal py-2">{key["Name"]}</a>
                                                            </li>
                                                        ))
                                                    }
                                                </ul>
                                            </div >
                                        </div>
                                        <div className="conte-icon">
                                        </div>
                                        <div className="flex">
                                            <a href="" className="rounded-full transition ease-in-out duration-500 my-5 ml-0 mr-3 hover:bg-Darkgrye-1 text-Darkgrye-5 hover:text-white p-2 hover:border-transparent border">
                                                <GrFacebookOption className=' text-3xl ' />
                                            </a>
                                            <a href="" className="rounded-full my-5 mx-3 transition ease-in-out duration-500 hover:bg-Darkgrye-1 text-Darkgrye-5 hover:text-white p-2 hover:border-transparent border">
                                                <GrLinkedin className=' text-3xl ' />
                                            </a>
                                            <a href="" className="rounded-full my-5 mx-3 hover:bg-Darkgrye-1 text-Darkgrye-5 transition ease-in-out duration-500 hover:text-white p-2 hover:border-transparent border">
                                                <GrTwitter className=' text-3xl ' />
                                            </a>
                                        </div>
                                    </div>
                                    <button
                                        className="nav-btn nav-btn3 nav-close-btn"
                                        onClick={showNavbar}>
                                        <FaTimes />
                                    </button>
                                </div>
                            </nav>
                            <button
                                className="nav-btn"
                                onClick={showNavbar}>
                                <FaBars />
                            </button>
                        </div>
                        <div className="Navtog NavHideens">
                            <nav className='bg-white navtogs' ref={navRefs}>
                                <div className="datacala"></div>
                                <div className="dtacal">
                                    <div className="flex px-28 flex-col pt-[6.4rem] justify-start">
                                        <img className='w-48 mr-auto ' src={window.location.origin + "/Asset-1.png"} alt="Logo" />
                                        <p className='pt-10 mr-auto w-4/5 text-[#666666] font-[Montserrat] text-lg'>One Creators has excelled in diverse design solutions, including game development, software, web, and mobile app development, advertising, and communication design since 2013</p>
                                        <div className="Manu-Cop text-start pt-8">
                                            <div >
                                                <ul className="mr-auto">
                                                    {
                                                        CompanyOverview1.map((key, id) => (
                                                            <li key={key["Name"]} className="mb-2 py-1">
                                                                <a href={key["link"]} className="hover:ml-3 transition-all 
                                                            transition-duration:200ms hover:text-Darkgrye-1 text-[26px] font-normal py-2">{key["Name"]}</a>
                                                            </li>
                                                        ))
                                                    }
                                                </ul>
                                            </div >
                                        </div>
                                        <div className="conte-icon">
                                        </div>
                                        <div className="flex">
                                            <a href="" className="rounded-full transition ease-in-out duration-500 my-5 ml-0 mr-3 hover:bg-Darkgrye-1 text-Darkgrye-5 hover:text-white p-2 hover:border-transparent border">
                                                <GrFacebookOption className=' text-3xl ' />
                                            </a>
                                            <a href="" className="rounded-full my-5 mx-3 transition ease-in-out duration-500 hover:bg-Darkgrye-1 text-Darkgrye-5 hover:text-white p-2 hover:border-transparent border">
                                                <GrLinkedin className=' text-3xl ' />
                                            </a>
                                            <a href="" className="rounded-full my-5 mx-3 hover:bg-Darkgrye-1 text-Darkgrye-5 transition ease-in-out duration-500 hover:text-white p-2 hover:border-transparent border">
                                                <GrTwitter className=' text-3xl ' />
                                            </a>
                                        </div>
                                    </div>
                                    <button
                                        className="nav-btn nav-btn3 nav-close-btn"
                                        onClick={showNavbar}>
                                        <FaTimes />
                                    </button>
                                </div>
                            </nav>
                            <button
                                className="nav-btn"
                                onClick={showNavbars}>
                                <FaBars />
                            </button>
                        </div>
                    </div>
                </div>

            </header>
        </>
    )
}
