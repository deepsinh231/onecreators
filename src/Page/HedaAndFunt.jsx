import React from 'react'
import { Navbar, Footer } from './'
import { Outlet, ScrollRestoration } from 'react-router-dom'

export default function HedaAndFunt() {
    return (
        <div>
            <Navbar />
            <main >
                <Outlet />
            </main>
            <Footer />
            <ScrollRestoration
                getKey={(location, matches) => {
                    return location.pathname;
                }} />
        </div>
    )
}
