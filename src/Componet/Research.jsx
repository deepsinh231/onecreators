import React from 'react'
import Container from './Container'

export default function Research({
  UXResearch, UXResearchVlue
}) {
  return (
    <div className="bg-black py-8 lg:py-20">
      <Container className="sm:pb-4">
        {UXResearch && UXResearch.map(key => (
          <div key={key["HedResearch"]} className="md:w-[90%] w-full mb-6 md:mb-9">
            <h1 className='text-white py-2 stext-black Looking-front1 font-bold leading-tight'>{key["HedResearch"]}</h1>
            <p className='text-lg md:text-xl font-normal w-full pb-4 text-white '>{key["PerResearch"]}</p>
          </div>
        ))}
        <div className="grid sm:grid-cols-4 grid-cols-1 gap-2">
        {UXResearchVlue && UXResearchVlue.map((key, id) => (
            <div key={key["V1"]} className="flex flex-col py-4 md:p-0">
              <dt className="mb-2 text-5xl text-center sm:text-left text-white sm:text-5xl  font-semibold md:text-left">{key["V1"]}</dt>
              <dd className={`${id ? "" : "sm:w-4/5"} text-white md:pt-1  text-center sm:text-left w-full font-semibold text-lg `}>{key["Name"]}</dd>
            </div>
          ))}
        </div>
      </Container >
    </div>
  )
}
