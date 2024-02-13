import React from 'react'
import { Navbar, Footer } from './'
import { Outlet } from 'react-router-dom'

export default function HedaAndFunt() {
    return (
        <div>
            <Navbar />
            <main >
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}
