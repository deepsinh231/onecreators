import { Footer, NavbarI } from './'
import { Outlet, ScrollRestoration } from 'react-router-dom'

export default function HedaAndFunt() {
    return (
        <div>
            <NavbarI texts="text-white" bg="bg-black" logo="/Logo-light.png" />
            <main >
                <Outlet />
            </main>
            <Footer />
            <ScrollRestoration
                getKey={(location) => {
                    return location.pathname;
                }} />
        </div>
    )
}
