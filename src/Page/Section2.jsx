import { BandSlider, Container } from '../Componet';



export default function Section2() {

    return (
        <div className="dark:bg-black py-8 lg:py-16 bg-white">
            <Container>
                <div className="md:w-5/6 w-full mb-6 md:mb-9">
                    <h1 className='dark:text-white py-2 stext-black Looking-front1 font-bold leading-tight'>Design & technology solutions for startups & enterprises</h1>
                    <p className='text-lg md:text-xl font-normal md:w-3/4 w-full pb-4 dark:text-white text-black'>We deliver sustainable and futuristic design and technology
                        solutions for startups and Enterprises.</p>
                </div>
                <div className="flex md:flex-row flex-col justify-between md:w-3/4 w-full text-center">
                    <div className="flex flex-col py-4 md:p-0">
                        <dt className="mb-2 text-5xl dark:text-white sm:text-5xl  font-semibold md:text-left">2100+</dt>
                        <dd className="text-black md:pt-1 font-semibold text-lg dark:text-Darkgrye-2">Projects delivered</dd>
                    </div>
                    <div className="flex flex-col py-4 md:p-0">
                        <dt className="mb-2 text-5xl dark:text-white sm:text-5xl font-semibold md:text-left">16+</dt>
                        <dd className="text-black md:pt-1 font-semibold text-lg dark:text-Darkgrye-2">Industry served</dd>
                    </div>
                    <div className="flex flex-col py-4 md:p-0">
                        <dt className="mb-2 text-5xl dark:text-white sm:text-5xl font-semibold md:text-left">8+</dt>
                        <dd className="text-black md:pt-1 font-semibold text-lg dark:text-Darkgrye-2">Awards</dd>
                    </div>
                </div>
                <div className="mt-16">
                    <BandSlider />
                </div>
            </Container >
        </div >
    )
}