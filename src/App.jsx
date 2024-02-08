import React from 'react'
import Footer from './Page/Footer.jsx'
import Sectiondiscuss from './Page/Sectiondiscuss.jsx'
import Technologyparadigm from './Page/Technologyparadigm.jsx'
import Expertsglobe from './Page/Expertsglobe.jsx'
import CrossIndustry from './Page/CrossIndustry.jsx'
import Crafting from './Page/Crafting.jsx'
import Services from './Page/Services.jsx'
import Section2 from './Page/Section2.jsx'
import Navbar from './Page/Navbar.jsx'
import Header from './Page/Header.jsx';
import Dele from './Page/Dele.jsx'


export default function App() {
  const carkthme = (e) => {
    e.preventDefault()
    document.documentElement.classList.toggle("dark");
  }
  return (
    <>
      <button className='btn fixed bottom-0 bg-stone-950 py-1 text-slate-200 px-2 ' onClick={carkthme}>
        Dark Btn
      </button>
      <Dele />
      <Navbar></Navbar>
      <Header></Header>
      <Section2></Section2>
      <Services></Services>
      <Crafting></Crafting>
      <CrossIndustry></CrossIndustry>
      <Expertsglobe></Expertsglobe>
      <Technologyparadigm></Technologyparadigm>
      <Sectiondiscuss></Sectiondiscuss>
      <Footer></Footer>

    </>
  )
}
