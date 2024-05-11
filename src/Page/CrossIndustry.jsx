import React from 'react'
import { Domainexpertise, Container } from '../Componet'

export default function CrossIndustry() {
    return (
        <>
            <div className="dark:bg-black  md:pb-28 pb-5 bg-white">
                <Container>
                    <div className="md:w-9/12 mb-6">
                        <h1 className='dark:text-white py-2 md:w-2/3 stext-black Looking-front font-bold leading-tight'>Cross-Industry domain expertise</h1>
                        <p className='text-lg md:text-xl font-normal pb-4 dark:text-white text-black'>Delivering solutions with industry-neutral expertise.</p>
                    </div>
                    <div className="md:pt-10 pt-2">
                        <div className="grid grid-cols-2  md:grid-cols-5 lg:grid-cols-4 gap-4">
                            <Domainexpertise img="/Asset-7.svg" Name="Healthcare" />
                            <Domainexpertise img="/Asset-6.svg" Name="Education" />
                            <Domainexpertise img="/Asset-8.svg" Name="Retail" />
                            <Domainexpertise img="/Asset-14.svg" Name="Real Estate" />
                            <Domainexpertise img="/Asset-9.svg" Name="Transport & Logistics" />
                            <Domainexpertise img="/Asset-11.svg" Name="Oil & Gas" />
                            <Domainexpertise img="/Asset-12.svg" Name="Fintech" />
                            <Domainexpertise img="/Asset-13.svg" Name="Media & Entertainment" />
                            <Domainexpertise img="/Asset-10.svg" Name="Travel & Hospitality" />
                            {/* <Domainexpertise iconcata="black" hideen="hidden" img="/Asset-10.svg" Name="Travel & Hospitality" /> */}
                        </div>

                    </div>
                </Container>
            </div>
        </>
    )
}
