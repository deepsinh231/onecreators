import React from 'react'
import Footer from './Page/Footer.jsx'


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
      <Footer></Footer>

    </>
  )
}
