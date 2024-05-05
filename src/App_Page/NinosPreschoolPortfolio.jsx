import React, { useEffect } from 'react'
import { ServiceHed, Container } from '../Componet'
import { Sectiondiscuss, ProjectsCardImg, Line_PO } from '../Page'
import { Link } from 'react-router-dom'

export default function NinosPreschoolPortfolio() {
  useEffect(() => {
    document.title = "Ninos Preschool - One Creators: Leading the Way in Design,App, and Game Development."
  }, [])
  const HedServishname = [
    {
      HedConts: "Innovating early education",
      pregrs: "Ninos sparks holistic growth through play and values like curiosity and innovation. We’re pioneering preschool education, driven by research and real-world needs."
    }
  ]
  return (
    <>
      <ServiceHed colortx="#7a7a7a" padding="lg:pt-28 md:pt-32 sm:pt-20 pt-[34px]" dipend="w-full" ButtonISTrue={true} className='w-full' HedServishname={HedServishname} />
      <ProjectsCardImg img={"/portfolio/Cover-inside.webp"} />
      <Container>
        <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
          <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
            <h2 className='pb-3'>Explore</h2>
          </div>
          <div className="sm:w-[75%]  w-full">
            <p className='text-justify text-lg text-[#1B1B1B]'>
              We delved deep into the world of early childhood education, conducted user tests, ensured data security, and closely monitored industry trends. By researching user needs, analyzing competitors, and gathering feedback, we identified the key challenges to address in the subsequent design and development phases. This exploration was the compass guiding our quest for excellence in preschool education.</p>
          </div>
        </div>
        <div className="flex sm:pb-[100x] pb-6  flex-wrap justify-between">
          <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
            <h2 className='pb-3'>Define</h2>
          </div>
          <div className="sm:w-[75%]  w-full">
            <div className="text-justify text-lg text-[#1B1B1B]">
              <p className='pb-4'>

                We honed our vision by identifying the specific needs of educators, parents, and young learners. This phase was all about shaping a clear and purposeful direction for our preschool application, ensuring it aligns perfectly with our mission to transform early education.</p>
            </div>
          </div>
        </div>
        <div className="flex pb-10 md:pt-10 pt-5 sm:pb-[80px]   flex-wrap justify-between">
          <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
            <h2 className='pb-3'>Challenges</h2>
          </div>
          <div className="sm:w-[75%]  w-full">
            <div className="text-justify text-lg text-[#1B1B1B]">
              <p className='pb-4'>
                Understanding and catering to the needs of preschool children posed a distinct challenge. We focused on creating an app that is intuitive, engaging, and safe for little users, striking a balance between fun and educational content to keep them excited about learning.</p>
            </div>
          </div>
        </div>
        <p className='text-[26px]'>Wireframe design</p>
      </Container>

      <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/Wireframe-scaled.webp"} />
      <Container>
        <div className="flex sm:pb-[70px] pb-6  flex-wrap justify-between">
          <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
            <h2 className='pb-3'>Design</h2>
          </div>
          <div className="sm:w-[75%]  w-full">
            <p className='text-justify text-lg text-[#1B1B1B]'>
              We creatively solved issues related to appointment booking and live consultations, resulting in a streamlined and user-friendly United Care Doctor App. This successful launch marked the achievement of an optimal user-centric healthcare solution, benefiting both patients and healthcare professionals.</p>
          </div>
        </div>
      </Container>
      <ProjectsCardImg img_class=" mx-auto sm:w-auto w-full" className="sm:py-[30px] py-3" img={"/portfolio/Ninos-all-app-images-scaled.webp"} />
      <Container>
        <div className="flex sm:pb-[70px] pb-6  sm:pt-[70px] pt-6 flex-wrap justify-between">
          <div className="sm:w-[25%] text-[#D53D49] text-[26px] font-normal w-full">
            <h2 className='pb-3'>Accomplished</h2>
          </div>
          <div className="sm:w-[75%]  w-full">
            <p className='text-justify text-lg text-[#1B1B1B]'>
              We achieved several milestones. Our user-centric interface prioritizes accessibility and functionality, seamlessly integrating play-based learning with holistic child development. Robust data security ensures a safe environment, while adaptability and innovation position us at the forefront of early education.</p>
          </div>
        </div>
      </Container>
      <div className="sm:py-10 py-5"></div>
      <Line_PO />
      <div className="py-4"></div>
      <Container>
        <div className="flex justify-between">
          <Link to="/portfolio/united-care" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">
            <span>&lt;</span> United care
          </Link>
          <Link to="/portfolio/astral-legends" className="sm:text-[32px] text-[18] text-[#ed1c24] font-medium">Astral legends <span>&gt;</span></Link>
        </div>
      </Container>
      <div className="sm:py-16 py-10"></div>
      <Sectiondiscuss />
    </>
  )
}
