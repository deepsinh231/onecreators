import { useEffect, useState } from 'react';
import { useCanonicalLink } from '../Componet';
import { Footer, NavbarI } from './'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'

export default function HedaAndFunt() {
    const baseURL = 'https://onecreators.in';
    useCanonicalLink(baseURL);
    const location = useLocation();
    const [addClass, setAddClass] = useState("py-4 sm:py-8  ")
    useEffect(() => {
        if (location.pathname === "/") {
            setAddClass("")
        } else {
            setAddClass("py-10 sm:py-6  md:py-8")
        }
    }, [location.pathname])

    return (
        <div>
            <NavbarI texts="text-white" bg="bg-black" logo="/Logo-light.png" />
            <div className={`${addClass}`}></div>
            <main >
                <Outlet />
            </main>
            <Footer />
            <ScrollRestoration
                getKey={(location) => {
                    return location.key;
                }}
            />
        </div>
    )
}
