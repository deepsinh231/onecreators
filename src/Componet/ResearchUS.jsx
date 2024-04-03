import React from 'react'
import Container from './Container'

export default function ResearchUS({
    UXResearchVlue
}) {
    return (
        <div className="py-8 lg:py-12">
            <Container className="sm:pb-4">
                <div className="grid sm:grid-cols-4 grid-cols-1 gap-2">
                    {UXResearchVlue && UXResearchVlue.map((key, id) => (
                        <div key={key["V1"]} className="flex flex-col py-4 md:p-0">
                            <dt className="mb-2 text-4xl text-center sm:text-left  font-bold md:text-left">{key["V1"]}</dt>
                            <dd className={`${id ? "" : "sm:w-4/5"} md:pt-1  text-center sm:text-left w-full font-semibold text-lg `}>{key["Name"]}</dd>
                        </div>
                    ))}
                </div>
            </Container >
        </div>
    )
}
