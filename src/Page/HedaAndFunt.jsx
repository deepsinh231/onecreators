import { Footer, NavbarI } from './'
import { Outlet } from 'react-router-dom'

export default function HedaAndFunt() {
    return (
        <div>
            <NavbarI texts="text-white" bg="bg-black" logo="/Logo-light.png" />
            <main >
                <Outlet />
            </main>
            <Footer />

        </div>
    )
}
