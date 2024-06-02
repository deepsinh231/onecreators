import { useEffect } from 'react'
import { Container, ServiceHed, Input } from '../Componet';
import { Link } from 'react-router-dom'

export default function Letstalk() {
    useEffect(() => {
        document.title = "Let's talk - One Creators: Leading the Way in Design, App, and Game Development."
    }, [])
    const HedServishname = [
        {
            HedConts: "Let’s innovate together!",
        }
    ]
    const onSubmitfomm = (e) => {
        e.preventDefault()
        console.log("file.value", e.currentTarget.elements.file.value,);
        console.log("email.value", e.currentTarget.elements.email.value,);
        console.log("name.value", e.currentTarget.elements.name.value,);
        console.log("message.value", e.currentTarget.elements.message.value);
    }
    return (
        <>
            <ServiceHed padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="lg:w-[90%] w-full" ButtonISTrue={true} className='w-full' HedServishname={HedServishname} />
            <Container className="">
                <p className='text-[20px] sm:w-1/2 md:w-2/3 lg:w-[64%] w-full font-normal'>We’re all ears! Share your requirements by filling out the form below or sending us an email at <strong><a href="mailto:info@onecreators.in">info@onecreators.in</a></strong></p>
            </Container>
            <Container className="md:pt-14 pt-6 md:pb-24 pb-10">
                <form onSubmit={onSubmitfomm} action="" className='flex flex-wrap justify-between gap-y-10'>
                    <h6 className='text-[20px]  w-full font-bold'>Tell us about your project requirements</h6 >
                    <Input type="text" name="name" wfull=" lg:w-[48%] w-full" placeholder="Your Name" />
                    <Input type="text" name="number" wfull="lg:w-[48%] w-full" placeholder="Mobile Number" />
                    <Input type="email" name="email" wfull="w-full" placeholder="Your Name" />
                    <textarea name="message" placeholder="Message..." className='px-3 shadow-input py-2 hover:bg-[#9b9b9b49]  bg-white text-[#696878] focus:bg-gray-50 duration-500 hover:border-2 border-2 border-white 
                                hover:border-[#6f6f70] w-full' rows="4" cols="50"></textarea>
                    <Input label="Attach File" name="file" type="file" wfull="w-full" placeholder="Your Name" />
                    <button className='btn-proime-1 bg-Darkgrye-1 text-white  px-11 py-3 text-base font-bold border-2 border-Darkgrye-1' type='submit'><span>lets-talk</span></button>
                </form>
            </Container >
            <div className="add bg-black px-10 py-20 my-10">
                <Container>
                    <div className="flex flex-col gap-x-10  gap-y-10 lg:flex-row text-white">
                        <div className="w-full lg:w-[15%]">
                            <h3 className='text-[#EB1C24] font-bold text-[28px]'>India</h3>
                        </div>
                        <div className="lg:w-[40%] w-full">
                            <strong className='text-base pb-5 block'>Ahmedabad</strong>
                            <div className="pb-5">
                                <p className='text-base'>Siddhivinayak Tower, A-720, Kataria Automobiles Rd, Makarba, Ahmedabad, Gujarat 380051</p>
                            </div>
                            <p className='text-base'><strong>Ph:</strong> <a href="tel:+919879758913">+91 9879 758 913</a></p>
                            <p className='text-base'><strong>Email:</strong> <a href="mailto:info@onecreators.in">info@onecreators.in</a></p>
                        </div>
                        <div className="map w-full lg:w-[55%]">
                            <iframe src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3672.8258383722423!2d72.499196!3d22.993431!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9ac2fa268de9%3A0xdc3d7a9868f7ac33!2sSiddhivinayak%20Business%20Towers!5e0!3m2!1sen!2sus!4v1715082084636!5m2!1sen!2sus" className='w-full h-[300px]' loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
                        </div>
                    </div>
                </Container >
            </div>
            <Link className='text-center p-5 border' to="/portfolio">portfolio</Link>
            <Link className='text-center p-5 border' to="/service">service</Link>
        </>
    )
}
