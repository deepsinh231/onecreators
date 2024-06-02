import React from 'react'
import { Link } from 'react-router-dom'

export default function Card1({
  img = "",
  alt = "Onecreators",
  tage,
  Titeal = "Designs for lasting impact",
  peregrf = "In a world where design saturates every facet of our",
  a,
  to = "#",
  Publishsoon,
  py8="py-8"

}) {
  return (
    <div className={`flex flex-col justify-center ${py8}`}>
      <div
        className="relative flex flex-col md:flex-row md:space-x-5 space-y-3 md:space-y-0   md:max-w-3xl ">
        <div className="sm:w-48 w-full md:w-1/3  grid md:place-items-center">
          <Link to={to} title={alt}>
            <img  loading="lazy" src={window.location.origin + img} alt={alt} className='blur-11' />
          </Link>
        </div>
        <div className="w-full md:w-2/3 flex flex-col">
          <div className="flex justify-between item-center">
            <p style={{ letterSpacing: "4px" }} className="text-sm md:pb-0 md:pt-0 pb-3 pt-5 dark:text-Darkgrye-6 text-Darkgrye-6 font-extrabold">{tage}</p>
          </div>
          <h3 className="font-bold md:w-3/4 py-2 dark:text-white text-black md:text-3xl text-xl">{Titeal}</h3>
          <p className="md:text-base font-normal pr-10 dark:text-white text-black py-5">{peregrf}</p>
          <p className="font-normal overflow-hidden pb-1  text-Darkgrye-1">
            {a &&
              <Link className='hover-read pb-1 inline-block' to={to}>{a}</Link>
            }
            {Publishsoon && <h3 className='dark:text-white text-black font-bold'>Publish soon</h3>}
          </p>
        </div>
      </div>
    </div>
  )
}
