import { Button, Line, LineRed } from '../Componet'

import serviceData from '../Datas/Portfolio.json';
import { Link } from 'react-router-dom';
import { SlClock } from "react-icons/sl";
import { RiUserLine } from "react-icons/ri";
import { IoIosSearch } from "react-icons/io";
import { useState } from 'react';
import { Window } from '@mui/icons-material';
export default function Portfolio() {
    const [curuntPage, setCuruntPage] = useState(1);
    const recodePage = 6;
    const lastIndex = curuntPage * recodePage;
    const firstIndex = lastIndex - recodePage;
    const recodes = serviceData.slice(firstIndex, lastIndex)
    const deep = ["Categories", "Archives"]
    const npage = Math.ceil(serviceData.length / recodePage)
    const numbers = [...Array(npage + 1).keys()].slice(1)
    return (
        <div className='max-w-[1200px] w-full mx-auto px-10'>

            <div className="flex flex-wrap justify-between">
                <div className="md:w-[65%] w-full md:mt-10 ">
                    {recodes.map((key) => (
                        <div key={key.name} className="shadow-sm my-10">
                            <div className="max-w-[600px] flex items-center rounded-t-md max-h-[380px] h-auto overflow-hidden">
                                <img loading='lazy' className='' src={window.location.origin + key['img-name']} alt="Web_application_development.webp" />
                            </div>
                            <div className="md:px-7">
                                <div className="flex items-center">
                                    <div className="flex items-center py-5">
                                        <SlClock className='text-Darkgrye-1 text-xl' />
                                        <span className='px-3 text-sm text-[#707070]'>{key.date}</span>
                                    </div>
                                    <div className="flex items-center px-2">
                                        <RiUserLine className='text-Darkgrye-1 text-xl' />
                                        <span className="px-3 text-sm text-[#707070]">by<Link to="#" className='text-black font-bold hover:text-Darkgrye-1'> admin</Link></span>
                                    </div>
                                </div>
                                <LineRed heights="h-[2px]" />
                                <Line className="py-0"></Line>
                                <div className="contenter-data pb-5">
                                    <Link className='hover:text-black/70 transition' to={key.Link}>
                                        <h3 className='mx:text-3xl sm:text-xl pt-5 font-bold'>{key.name}</h3>
                                    </Link>
                                    <p className='text-[#666] font-normal text-base py-6'>{key.description}</p>
                                    <Button to={key.Link}>Read More</Button>
                                </div>
                            </div>
                        </div>
                    ))}
                    <div className="flex justify-center">

                        <button className='hidden' onClick={prePage}>Preve</button>
                        {numbers.map((n, i) => (
                            <button className={`py-2 px-4 border hover:bg-Darkgrye-1 hover:text-white font-bold mx-2 ${curuntPage == n ? "bg-Darkgrye-1 text-white" : ""}`} onClick={() => [changeCpage(n)]} key={i}>{n}</button>
                        ))}
                        <button className='hidden' onClick={NextPage}>Next</button>
                        <button onClick={() => (window.innerHeight = 0)}>{console.log()}BTn</button>
                    </div>
                </div>
                <div className="md:w-1/4 w-full md:pl-2">
                    <div className="sticky top-[0] my-10">
                        <div className="md:pt-10"></div>
                        <div className="flex relative">
                            <input type="search" placeholder='search' className='p-2 w-full border-[1px]' />
                            <IoIosSearch onClick={() => { console.log("search"); }} className='text-Darkgrye-1 z-10 absolute right-0 p-2 border-l-[1px] text-[41px] top-[0%]' />
                        </div>
                        {deep.map((key) => (
                            <div key={key} className=" pt-7">
                                <h4 className='font-bold text-[22px] py-3 text-black'>{key}</h4>
                                <LineRed heights='h-[4px]' />
                                <div className="flex items-center justify-between pt-10">
                                    <span className='font-bold text-[15px]'>Design</span>
                                    <div className="conutn font-bold text-[15px]">
                                        <span className='w-[20px] font-normal text-center inline-block bg-[#eee]'>3</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </div>
    )
    function prePage() {
        if (curuntPage !== firstIndex) {
            setCuruntPage(curuntPage - 1)
        }
    }
    function changeCpage(id) {
        setCuruntPage(id)
    }
    function NextPage() {

        if (curuntPage !== lastIndex) {
            setCuruntPage(curuntPage + 1)
        }
    }
}
