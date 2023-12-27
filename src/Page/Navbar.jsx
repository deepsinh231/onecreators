// import { Fragment } from 'react'
// import { Disclosure, Menu, Transition } from '@headlessui/react'
// import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'

// const navigation = [
//     { name: 'Company', href: '#', current: true },
//     { name: 'Services', href: '#', current: false },
//     { name: 'Projects', href: '#', current: false },
//     { name: 'Let’s talk', href: '#', current: false },
// ]

// function classNames(...classes) {
//     return classes.filter(Boolean).join(' ')
// }

// export default function Example() {
//     return (
//         <>
//             <Disclosure as="nav" className="bg-black p-3">
//                 {({ open }) => (
//                     <>
//                         <div className="container p-0">
//                             <div className="mx-auto max-w-7xl px-2 sm:px-0 lg:px-8">
//                                 <div className="relative flex h-16 items-center justify-between">

//                                     <div className="flex flex-1 items-center justify-start sm:items-center sm:justify-start">
//                                         <div className="flex flex-shrink-0 items-center">
//                                             <img
//                                                 className="h-11 w-auto"
//                                                 src={window.location.origin + '/Logo-light.png'}
//                                                 alt="Your Company"
//                                             />
//                                         </div>
//                                         <div className="hidden sm:ml-4  md:ml-16 lg:ml-24 sm:block">
//                                             <div className="flex space-x-4">
//                                             <ul>
//                                                 <li className=' relative navhover-1'>
//                                                 <a  href="#" className='text-white hover:text-Darkgrye-1 px-3 py-3 text-sm font-medium'>Company</a>
//                                                 <div className="navhover-1-activ1 w-full absolute bottom-0 text-white">
//                                                     <p>he</p>
//                                                 </div>

//                                                 </li>
//                                             </ul>
//                                                 <a href="#" className='text-white hover:text-Darkgrye-1 px-3 py-2 text-sm font-medium'>Services</a>
//                                                 <a href="#" className='text-white hover:text-Darkgrye-1 px-3 py-2 text-sm font-medium'>Projects</a>
//                                                 <a href="#" className='text-white hover:text-Darkgrye-1 px-3 py-2 text-sm font-medium'>Let’s talk</a>

//                                             </div>
//                                         </div>
//                                     </div>
//                                     <div className="absolute inset-y-0 left-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">

//                                     </div>
//                                     <div className="absolute inset-y-0 right-0 flex items-center">
//                                         {/* Mobile menu button*/}
//                                         <Disclosure.Button className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
//                                             <span className="absolute -inset-0.5" />
//                                             <span className="sr-only">Open main menu</span>
//                                             {open ? (
//                                                 <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
//                                             ) : (
//                                                 <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
//                                             )}
//                                         </Disclosure.Button>
//                                     </div>
//                                 </div>
//                             </div>

//                             <Disclosure.Panel className="w-full ">
//                                 <div className="space-y-1 px-2 pb-3 pt-2">
//                                     {navigation.map((item) => (
//                                         <Disclosure.Button
//                                             key={item.name}
//                                             as="a"
//                                             href={item.href}
//                                             className={classNames(
//                                                 'text-white hover:text-Darkgrye-1 px-3 py-2 text-sm font-medium')}
//                                             aria-current={item.current ? 'page' : undefined}
//                                         >
//                                             {item.name}
//                                         </Disclosure.Button>
//                                     ))}
//                                 </div>
//                             </Disclosure.Panel>
//                         </div>
//                     </>
//                 )}
//             </Disclosure>
//         </>

//     )
// }

import React from 'react'
import { IoIosArrowUp } from "react-icons/io";
import { Foterlink,Hedarlink } from '../Data/Date';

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
                <div className="container px-1">
                    <div className="flex items-center  py-7 justify-between">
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
                </div>
            </header>
        </>
    )
}
