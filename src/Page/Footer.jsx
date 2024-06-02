import React from 'react'
import { Foterlink } from '../Data/Date';
import { Container, Line } from '../Componet';
import { GrFacebookOption, GrLinkedin, GrTwitter } from "react-icons/gr";
import { NavLink } from "react-router-dom";
function Footer() {
    const Datekey = []
    for (let index = 0; index < Foterlink.length; index++) {
        Datekey.push(Object.keys(Foterlink[index]))
    }
    return (
        <>
            <footer className="dark:bg-black bg-white">
                <Container>
                    <div className="md:pt-16">
                        <div className="py-3 sm:py-7"></div>
                        <div className="grid grid-cols-1 gap-4 py-6 lg:py-8 lg:grid-cols-4 sm:grid-cols-2">
                            {
                                Foterlink.map((id, key) => (
                                    <div key={key} >
                                        <div className="border-l-2 border-l-200 border-l-Darkgrye-1">
                                            <h2 className="mb-9 w-2/3 ml-3 text-xl  font-bold dark:text-white capitalize text-black">
                                                {Datekey[key]}</h2>
                                        </div>
                                        <ul className="ml-3 dark:text-Darkgrye-3 text-Darkgrye-2 font-light">
                                            {Foterlink[key][Datekey[key]].map((keys, id) => (
                                                <li key={id} className="mb-4">
                                                    <span className=''>
                                                        <NavLink onClick={({ isActive }) => (isActive ? document.documentElement.scrollTop = 0 : document.documentElement.scrollTop = 0, document.title = `${keys["Name"]} - One Creators: Leading the Way in Design, App, and Game Development.`)} to={keys["link"]} className="pxl-links font-normal py-2">{keys["Name"]}</NavLink>
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div >
                                ))
                            }
                        </div>
                    </div>
                    <Line />
                    <div className="md:py-12 py-9">
                        <div className="flex justify-between  flex-wrap lg:flex-nowrap">
                            <div className="md:basis-1/4 basis-52 md:m-0 m-auto ">
                                <img loading="lazy" className='h-16 dark:hidden
                                  block' src={window.location.origin + '/Asset-1.png'} alt='' />
                                <img loading="lazy" className='h-16 dark:block  hidden' src={window.location.origin + '/Asset-2.png'} alt='' />
                                <div className="flex m-auto md:justify-start justify-center">
                                    <a href="https://www.facebook.com/onecreatorsinfotechsolutions/" className="rounded-full transition ease-in-out duration-500 my-5 mx-3 hover:bg-Darkgrye-1 text-Darkgrye-5 hover:text-white p-2 hover:border-transparent border">
                                        <GrFacebookOption className=' text-xl ' />
                                    </a>
                                    <a href="https://in.linkedin.com/company/onecreators" className="rounded-full my-5 mx-3 transition ease-in-out duration-500 hover:bg-Darkgrye-1 text-Darkgrye-5 hover:text-white p-2 hover:border-transparent border">
                                        <GrLinkedin className=' text-xl ' />
                                    </a>
                                    <a href="https://x.com/onecreatorsart" className="rounded-full my-5 mx-3 hover:bg-Darkgrye-1 text-Darkgrye-5 transition ease-in-out duration-500 hover:text-white p-2 hover:border-transparent border">
                                        <GrTwitter className=' text-xl ' />
                                    </a>
                                </div>
                            </div>
                            <div className="md:basis-3/5 md:py-0 pt-7">
                                <p className='text-Darkgrye-2 pr-3 text-center md:text-left dark:text-Darkgrye-3'>
                                    One Creators has excelled in diverse design solutions,
                                    including game development, software, web, and mobile app
                                    development, advertising, and communication design since 2013.
                                </p>
                            </div>
                        </div>
                    </div>
                    <Line />
                    <div className=" ">
                        <div className="footer-text lg:w-full md:text-left text-center">
                            <p className='text-Darkgrye-2 text-sm sm:text-base   dark:text-Darkgrye-3'>
                                © {new Date().getFullYear()} One Creators Infotech Solutions Pvt. Ltd.
                            </p>
                        </div>
                    </div>
                    <div className="md:py-2 py-3  lg:py-14"></div>
                </Container>

            </footer >
        </>
    )
}

export default Footer;