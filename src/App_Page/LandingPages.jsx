import React, { useEffect } from 'react'
import {
    Crafting, CrossIndustry, Expertsglobe,
    Header, Navbar, NavbarI, Section2, Sectiondiscuss, Services, Technologyparadigm
} from '../Page'

export default function LandingPages() {
    useEffect(() => {
        document.title = "One Creators: Leading the Way in Design,App, and Game Development."
    }, [])
    return (
        <div>
            {/* <Navbar texts="text-white" bg="bg-black" logo="/Logo-light.png" /> */}
            <NavbarI texts="text-white" bg="bg-black" logo="/Logo-light.png" />
            <Header></Header>
            <Section2></Section2>
            <Services></Services>
            <Crafting></Crafting>
            <CrossIndustry></CrossIndustry>
            <Expertsglobe></Expertsglobe>
            <Technologyparadigm></Technologyparadigm>
            <Sectiondiscuss></Sectiondiscuss>
        </div>
    )
}
