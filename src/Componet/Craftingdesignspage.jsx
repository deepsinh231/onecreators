import React from 'react'
import Container from './Container'
import parse from 'html-react-parser';

export default function Craftingdesignspage({ Craftingdesigns }) {
    return (
        <>
            {Craftingdesigns.sections && Craftingdesigns.sections.map((data) => (
                <Container key={data.heading}>

                    <div className={`${data?.headingclass} w-full`}>
                        <h3 className='py-6 text-[30px] font-bold'>{data?.heading}</h3>
                        {data?.description && data?.description.map((descriptiondata) => (
                            <div key={descriptiondata}>
                                {parse(`${descriptiondata}`)}
                            </div>
                        ))}
                    </div>
                </Container>
            ))}
        </>
    )
}
