import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Foterlink, CompanyOverview, CompanyOverview1 } from '../Data/Date';
import { IoIosArrowUp } from "react-icons/io";
import { GrFacebookOption, GrLinkedin, GrTwitter } from "react-icons/gr";
import { MdLocationOn } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { HiMail } from "react-icons/hi";
import {
    Accordion,
    AccordionHeader,
    AccordionBody,
} from "@material-tailwind/react";
function Icon(id, open) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className={`${id === open ? "rotate-180" : ""} h-5 w-5 transition-transform`}
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
    );
}
const Datekey = []
for (let index = 0; index < Foterlink.length; index++) {
    Datekey.push(Object.keys(Foterlink[index]))
}
const Datekey3 = []
for (let index = 0; index < CompanyOverview.length; index++) {
    Datekey3.push(Object.keys(CompanyOverview[index]))
}
export default function NavbarI() {
    const [hamburger, setHamburger] = useState(false)
    const [lastScrollTop, setLastScrollTop] = useState(0);
    const [logo, setLogo] = useState("/OneCreators_logo_white.svg");
    const [navbarStyle, setNavbarStyle] = useState({ top: '0' });
    const [open, setOpen] = React.useState(0);
    const [navBg, setnavbg] = React.useState("black");
    const [navtext, setnavtext] = React.useState("white");
    const [Activebg, setActivebg] = React.useState(0);
    const [windowSize, setWindowSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });
    const location = useLocation();

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener('resize', handleResize);

        // Cleanup listener on component unmount
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    useEffect(() => {
        if (location.pathname === "/") {
            setLogo("/OneCreators_logo_white.svg")
            setnavbg("black")
            setnavtext("white")
            setActivebg("")
            if (windowSize.width <= 1115) {
                setLogo("/OneCreators_logo_white.svg")
                setnavbg("black")
                setnavtext("white")
                setActivebg("")
            } else {
                if (lastScrollTop <= 100) {
                    setLogo("/OneCreators_logo_white.svg")
                    setnavtext("white")
                } else {
                    setLogo("/OneCreators_logo_black.svg")
                    setnavtext("black")
                    setnavbg("white shadow-xl")
                    setActivebg("Active-bg")
                }
            }

        }
        else {
            setLogo("/OneCreators_logo_black.svg")
            setnavbg("white")
            setnavtext("black")
            setActivebg("Active-bg")
            if (lastScrollTop <= 100) {
                setnavbg("white")
            } else {
                setnavbg("white shadow-xl")
            }
            if (windowSize.width <= 1115) {
                setLogo("/OneCreators_logo_white.svg")
                setActivebg("")
                setnavbg("black")

            }
        }

    }, [windowSize.width, location.pathname, lastScrollTop])
    const handleOpen = (value) => setOpen(open === value ? 0 : value);
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

            if (scrollTop > lastScrollTop) {
                setNavbarStyle({ top: '-110px' });
            } else {
                setNavbarStyle({ top: '0' });
            }

            setLastScrollTop(scrollTop);

        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollTop]);

    return (
        <div id="navbar" style={{ position: 'fixed', top: navbarStyle.top, transition: 'top 0.3s' }}
            className={` w-full  px-3 z-50 bg-${navBg}`} >
            <div className="flex items-center  justify-between py-4 max-w-[1390px] w-full mx-auto" >
                <div className="w-28">
                    <Link to="/">
                        <img className="h-10 w-auto dn" src={window.location.origin + logo} alt="One Creators" />
                    </Link>
                </div>
                <main className={`main-class  NavHideen text-${navtext}`}>
                    <ul>
                        <li className="inline-block hovar-drop-nav ">
                            <a className="px-4 py-8 hover:text-Darkgrye-1 hovercol text-sm font-medium" href="#">Company <IoIosArrowUp className='inline-block navlogo' /></a>
                            <div className="data-class-list dark:bg-slate-900 dark:text-white text-black bg-white">
                                <Company />
                            </div>
                        </li>
                        <li className="inline-block hovar-drop-nav">
                            <a className="px-4 py-10 hover:text-Darkgrye-1 hovercol text-sm font-medium" href="#">Service <IoIosArrowUp className='inline-block navlogo' /></a>
                            <div className="data-class-list dark:bg-slate-900 dark:text-white text-black bg-white">
                                <ServicesData />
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
                    <nav className={`bg-white navtogs ${hamburger ? "responsive_nav" : ""}`}  >
                        <div className="datacala"></div>
                        <div className="dtacal w-[900px]">
                            <div className="flex px-28 flex-col pt-[6.4rem] justify-start">
                                <img className='w-48 mr-auto ' src={window.location.origin + "/Asset-1.png"} alt="Logo" />
                                <p className='pt-10 mr-auto w-4/5 text-[#666666] font-[Montserrat] text-lg'>One Creators has excelled in diverse design solutions, including game development, software, web, and mobile app development, advertising, and communication design since 2013</p>
                                <div className="Manu-Cop text-start pt-8">
                                    <div >
                                        <ul className="mr-auto">
                                            {
                                                CompanyOverview1.map((key) => (
                                                    <li key={key["Name"]} className="mb-2 py-1">
                                                        <Link to={key["link"]} onClick={() => setHamburger(false)} className="hover:ml-3 transition-all 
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
                            <div className={`hamburger nav-btn nav-btn3 nav-close-btn ${hamburger ? "is-active" : ""}`} onClick={() => setHamburger(!hamburger)}>
                                <div className="hamburger__container">
                                    <div className={`hamburger__inner${lastScrollTop <= 100 ? "" : "Active-bg"}`}></div>
                                    <div className="hamburger__hidden"></div>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>
                <div className="Navtog NavHideens">
                    <nav className={`bg-black navtogs ${hamburger ? "responsive_nav" : ""}`}  >
                        <div className="datacala"></div>
                        <div className="dtacal sm:w-auto w-[100%]  !bg-black text-white">
                            <div className="flex pr-44 pl-10 flex-col pt-[25px] justify-start">
                                <img className='w-[130px] mr-auto ' src={window.location.origin + "/OneCreators_logo_white.svg"} alt="Logo" />
                            </div>
                            <div className="p-10">
                                <Accordion open={open === 1} icon={<Icon id={1} open={open} />}>
                                    <AccordionHeader onClick={() => handleOpen(1)}>Company</AccordionHeader>
                                    <AccordionBody>
                                        <div>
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
                                                                        [(isActive ? document.title = `${keys["Name"]} - One Creators: Leading the Way in Design,
                                            App, and Game Development.` :
                                                                            document.title = `${keys["Name"]} - One Creators: Leading the Way in Design,
                                              App, and Game Development.`), setHamburger(false)]} to={keys["link"]} className="pxl-links hover:ml-3 font-medium text-sm py-2">{keys["Name"]}</NavLink>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div >
                                                ))
                                            }
                                        </div>
                                    </AccordionBody>
                                </Accordion>
                                <Accordion open={open === 2} icon={<Icon id={2} open={open} />}>
                                    <AccordionHeader onClick={() => handleOpen(2)}>
                                        Services
                                    </AccordionHeader>
                                    <AccordionBody>
                                        <div>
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
                                                                    <NavLink onClick={() => setHamburger(false)} to={keys["link"]} className="pxl-links hover:ml-3 font-medium text-sm py-2">{keys["Name"]}</NavLink>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div >
                                                ))
                                            }
                                        </div>
                                    </AccordionBody>
                                </Accordion>
                                <Accordion>
                                    <AccordionHeader >
                                        <Link onClick={() => setHamburger(false)} to="/projects">Projects</Link>
                                    </AccordionHeader>
                                </Accordion>
                                <Accordion>
                                    <AccordionHeader >
                                        <Link onClick={() => setHamburger(false)} to="/lets-talk">Let's talk</Link>
                                    </AccordionHeader>
                                </Accordion>
                            </div>
                            <div className={`hamburger nav-btn nav-btn3 nav-close-btn ${hamburger ? "is-active" : ""}`} onClick={() => setHamburger(!hamburger)}>
                                <div className="hamburger__container">
                                    <div className={`hamburger__inner`}></div>
                                    <div className="hamburger__hidden"></div>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>
                <div className={`hamburger ${hamburger ? "is-active" : ""}`} onClick={() => setHamburger(!hamburger)}>
                    <div className="hamburger__container">
                        <div className={`hamburger__inner ${Activebg} `}></div>
                        <div className="hamburger__hidden"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function ServicesData({
    className = "grid max-w-7xl mx-auto grid-cols-1 gap-10 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2"
}) {

    return (
        <div className={`${className}`}>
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
                                    <NavLink to={keys["link"]} className="pxl-links hover:ml-3 font-medium text-sm py-2">{keys["Name"]}</NavLink>
                                </li>
                            ))}
                        </ul>
                    </div >
                ))
            }
        </div>
    )
}
function Company({
    className = "px-6 max-w-7xl mx-auto grid grid-cols-1 gap-10 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2"
}) {

    return (

        <div className={`${className}`}>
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
    )
}
