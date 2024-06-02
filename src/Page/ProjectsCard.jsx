import React from 'react';
import { Container } from '../Componet'
import { Link } from "react-router-dom";

export default function ProjectsCard({
    projects_page_data
}) {
    return (
        <>
            {projects_page_data && projects_page_data.map((data) => (
                <Container key={data["name"]} className="pt-3 sm:mb-40 mb-12">

                    <div>
                        <h3 className='text-[18px] font-bold'>{data["name"]}</h3>
                        <p className='text-[#A1A3AC] text-sm font-normal'>{data["sub_name"]}</p>
                        <span className='w-32 h-[0.1px] my-2 md:my-5 bg-black inline-block '></span>
                        <p className='sm:w-[70%] mb-9 w-full'>{data["data"]}</p>
                        <Link to={data["link"]}>
                            <img loading="lazy" className='w-full img-hover-Pro' src={window.location.origin + data["img"]} alt={data["name"]} />
                        </Link>
                    </div>
                </Container>
            ))}
        </>
    )
}
