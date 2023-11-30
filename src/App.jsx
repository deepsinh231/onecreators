import React from 'react'
import Footer from './Page/Footer.jsx'
import Sectiondiscuss from './Page/Sectiondiscuss.jsx'
import Technologyparadigm from './Page/Technologyparadigm.jsx'
import Expertsglobe from './Page/Expertsglobe.jsx'
import CrossIndustry from './Page/CrossIndustry.jsx'
import Crafting from './Page/Crafting.jsx'
import Services from './Page/Services.jsx'
import Section2 from './Page/Section2.jsx'


export default function App() {
  const carkthme = (e) => {
    e.preventDefault()
    document.documentElement.classList.toggle("dark");
  }
  return (
    <>
      <button className='btn' onClick={carkthme}>
        Dark mode
      </button>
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
