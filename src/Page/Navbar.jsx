import React, { useRef } from 'react'
import { IoIosArrowUp } from "react-icons/io";
import { FaTimes, FaBars } from "react-icons/fa";
import { Foterlink, CompanyOverview, CompanyOverview1 } from '../Data/Date';
import { GrFacebookOption, GrLinkedin, GrTwitter } from "react-icons/gr";
import { MdLocationOn } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { HiMail } from "react-icons/hi";
import { NavLink, Link } from 'react-router-dom';



export default function Navbar({
    bg = "bg-white",
    texts = "text-black",
    logo = "/Logo-Dark.webp"
}) {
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
    const Datekey3 = []
    for (let index = 0; index < CompanyOverview.length; index++) {
        Datekey3.push(Object.keys(CompanyOverview[index]))
    }


    return (
        <>
            <header id="header-nav" className={`${bg} z-50 relative`}>
                <div className="max-w-7xl pd-55 mx-auto">
                    <div className="flex items-center  py-6 justify-between">
                        <div className="">
                            <Link to="/">
                                <img className="h-10 w-auto" src={window.location.origin + logo} alt="One Creators" />
                            </Link>
                        </div>

                        <main className={`main-class NavHideen ${texts}`}>
                            <ul>
                                <li className="inline-block hovar-drop-nav ">
                                    <a className="px-4 py-8 hover:text-Darkgrye-1 text-sm font-medium" href="#">Company <IoIosArrowUp className='inline-block navlogo' /></a>
                                    <div className="data-class-list dark:bg-slate-900 dark:text-white text-black bg-white">
                                        <div className="px-6 max-w-7xl mx-auto grid grid-cols-1 gap-10 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2">
                                            {
                                                CompanyOverview.map((id, key) => (
                                                    <div key={key + id}>
                                                        <div className="">
                                                            <h2 className="mb-9 ml-3 text-xl font-medium dark:text-white capitalize text-Darkgrye-7">
                                                                {Datekey3[key]}</h2>
                                                        </div>
                                                        <ul className="ml-3 dark:text-Darkgrye-3 text-Darkgrye-8 font-light">
                                                            {CompanyOverview[key][Datekey3[key]].map((keys, id) => (
                                                                <li key={id} className="mb-4 py-1">
                                                                    <NavLink onClick={({ isActive }) =>
                                                                    (isActive ? document.title = `${keys["Name"]} - One Creators: Leading the Way in Design,
                                                                    App, and Game Development.` :
                                                                        document.title = `${keys["Name"]} - One Creators: Leading the Way in Design,
                                                                      App, and Game Development.`)} to={keys["link"]} className="pxl-links hover:ml-3 font-medium text-sm py-2">{keys["Name"]}</NavLink>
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
                                                    <div key={key + id}>
                                                        <div className="">
                                                            <h2 className="mb-9 ml-3 text-xl font-medium dark:text-white capitalize text-Darkgrye-7">
                                                                {Datekey[key]}</h2>
                                                        </div>
                                                        <ul className="ml-3 dark:text-Darkgrye-3 text-Darkgrye-8 font-light">
                                                            {Foterlink[key][Datekey[key]].map((keys, id) => (
                                                                <li key={`${key + id} +1`} className="mb-4 py-1">
                                                                    <NavLink onClick={({ isActive }) =>
                                                                    (isActive ? document.title = `${keys["Name"]} - One Creators: Leading the Way in Design,
                                                                    App, and Game Development.` :
                                                                        document.title = `${keys["Name"]} - One Creators: Leading the Way in Design,
                                                                      App, and Game Development.`)} to={keys["link"]} className="pxl-links hover:ml-3 font-medium text-sm py-2">{keys["Name"]}</NavLink>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div >
                                                ))
                                            }
                                        </div>
                                    </div>
                                </li>
                                <li className="inline-block"><NavLink onClick={({ isActive }) =>
                                (isActive ? document.title = `Projects - One Creators: Leading the Way in Design,
                                                                    App, and Game Development.` :
                                    document.title = `Projects - One Creators: Leading the Way in Design,
                                                                      App, and Game Development.`)} className="p-4 hover:text-Darkgrye-1 text-sm font-medium" to="/projects">Projects</NavLink>
                                </li>
                                <li className="inline-block"><NavLink onClick={({ isActive }) =>
                                (isActive ? document.title = `Let’s talk - One Creators: Leading the Way in Design,
                                                                    App, and Game Development.` :
                                    document.title = `Let’s talk - One Creators: Leading the Way in Design,
                                                                      App, and Game Development.`)} className="p-4 hover:text-Darkgrye-1 text-sm font-medium" to="/lets-talk">Let’s talk</NavLink>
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
                                                            <li key={key["Name"]} onClick={showNavbar} className="mb-2 py-1">
                                                                <Link to={key["link"]} className="hover:ml-3 transition-all 
                                                            transition-duration:200ms hover:text-Darkgrye-1 text-[26px] font-normal py-2">{key["Name"]}</Link>
                                                            </li>
                                                        ))
                                                    }
                                                </ul>
                                            </div >
                                        </div>
                                        <div className="conte-icon mt-10 mb-9 flex  items-center">
                                            <div className="flex items-center pr-5 ">
                                                <MdLocationOn className='mr-3  text-[18px] text-Darkgrye-1' />
                                                <h4 className='hover:text-Darkgrye-1   text-[15px]'>India</h4>
                                            </div>
                                            <div className="flex items-center  hover:pl-2 transition-all pr-5 ">
                                                <IoCall className='mr-3  text-[18px] text-Darkgrye-1' />
                                                <h4 className='hover:text-Darkgrye-1   text-[15px]'><a href="tel:+919879758913">+91 9879 758 913</a></h4>
                                            </div>
                                            <div className="flex items-center hover:pl-2 transition-all  pr-5 ">
                                                <HiMail className='mr-3  text-[18px] text-Darkgrye-1' />
                                                <h4 className='hover:text-Darkgrye-1   text-[15px]'><a href="mailto:info@onecreators.in">info@onecreators.in</a></h4>
                                            </div>
                                        </div>
                                        <div className="flex">
                                            <a href="https://www.facebook.com/onecreatorsinfotechsolutions/" className="rounded-full transition ease-in-out duration-500 my-5 ml-0 mr-3 hover:bg-Darkgrye-1 text-Darkgrye-5 hover:text-white p-2 hover:border-transparent border">
                                                <GrFacebookOption className=' text-xl ' />
                                            </a>
                                            <a href="https://in.linkedin.com/company/onecreators" className="rounded-full my-5 mx-3 transition ease-in-out duration-500 hover:bg-Darkgrye-1 text-Darkgrye-5 hover:text-white p-2 hover:border-transparent border">
                                                <GrLinkedin className=' text-xl ' />
                                            </a>
                                            <a href="https://twitter.com/onecreatorsart" className="rounded-full my-5 mx-3 hover:bg-Darkgrye-1 text-Darkgrye-5 transition ease-in-out duration-500 hover:text-white p-2 hover:border-transparent border">
                                                <GrTwitter className=' text-xl ' />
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
                                <FaBars className={`${texts}`}/>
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
                                                        CompanyOverview1.map((key) => (
                                                            <li key={key["Name"]} className="mb-2 py-1">
                                                                <a href={key["link"]} className="hover:ml-3 transition-all 
                                                            transition-duration:200ms hover:text-Darkgrye-1 text-[26px] font-normal py-2">{key["Name"]}</a>
                                                            </li>
                                                        ))
                                                    }
                                                </ul>
                                            </div >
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
