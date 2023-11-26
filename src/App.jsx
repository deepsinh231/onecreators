import React from 'react'
import Footer from './Page/Footer.jsx'
import Sectiondiscuss from './Page/Sectiondiscuss.jsx'


export default function App() {
  const carkthme = (e) => {
    e.preventDefault()
    document.documentElement.classList.toggle("dark");
  }
  return (
    <>
      <button className='btn' onClick={carkthme}>
        btn
      </button>
      <Sectiondiscuss></Sectiondiscuss>
      <Footer></Footer>

    </>
  )
}
