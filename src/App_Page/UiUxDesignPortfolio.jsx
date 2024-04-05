import React, { useEffect } from 'react'
import { ServiceHed } from '../Componet'
import { Sectiondiscuss, ProjectsCardImg } from '../Page'

export default function UiUxDesignPortfolio() {
    useEffect(() => {
        document.title = "XQ Globle - One Creators: Leading the Way in Design,App, and Game Development."
    }, [])

    const HedServishname = [
        {
            HedConts: "Creating a system to identify top talent",
            pregrs: "XQ is a global Business Process Management company enabling business transformation in the areas of finance, accounting, and recruitment operations."
        }
    ]
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full  md:w-[70%]" ButtonISTrue={true} className='sm:w-1/2 md:w-2/3 lg:w-[60%] w-full' HedServishname={HedServishname} />
            <ProjectsCardImg img={"XQ_global.webp"} />
            <Sectiondiscuss />
        </>
    )
}
