import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Scrollbar } from 'swiper/modules';
import { imglogo } from '../Data/Date'
import { Container } from '../Componet';
import styled from 'styled-components';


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
                <Contaisns className="mt-16">
                    <Swiper
                        effect="fade"
                        slidesPerView={3}
                        spaceBetween={50}
                        loop={true}
                        autoplay={{
                            delay: 4000,
                            disableOnInteraction: true,
                        }}
                        pagination={{
                            clickable: true,
                        }}
                        breakpoints={{
                            450: {
                                slidesPerView: 3,
                                spaceBetween: 50,
                            },
                            640: {
                                slidesPerView: 3,
                                spaceBetween: 50,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 50,
                            },
                            1024: {
                                slidesPerView: 6,
                                spaceBetween: 50,
                            },
                        }}
                        modules={[Scrollbar, Autoplay]}
                        className="mySwiper"
                    >
                        {
                            imglogo.map((index, key) => (
                                <SwiperSlide key={key}>
                                    <div className="relative overflow-hidden activ-hover">
                                        <img className='logo-img-hover' src={window.location.origin + `/${index}2.webp`} alt="" />
                                        <img className='logo-img-hover1' src={window.location.origin + `/${index}1.webp`} alt="" />
                                    </div>
                                </SwiperSlide>
                            ))
                        }
                        <SwiperSlide className=''>
                            <div className="relative overflow-hidden activ-hover">
                                <img className=' logo-img-hover' src={window.location.origin + "/G2.webp"} alt="" />
                                <img className='' src={window.location.origin + "/G1.webp"} alt="" />
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </Contaisns>
            </Container >
        </div >
    )
}

const Contaisns = styled.div`
  .swiper {
    width: 100%;
    height: 100%;
  }
  
  .swiper-slide {
    text-align: center;
    font-size: 18px;
    background: #fff;
  
    /* Center slide text vertically */
    display: flex;
    justify-content: center;
    align-items: center;
  }
  
  .swiper-slide img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  
  .append-buttons {
    text-align: center;
    margin-top: 20px;
  }
  
  .append-buttons button {
    display: inline-block;
    cursor: pointer;
    border: 1px solid #007aff;
    color: #007aff;
    text-decoration: none;
    padding: 4px 10px;
    border-radius: 4px;
    margin: 0 10px;
    font-size: 13px;
  }
  .swiper-pagination{
    display: none;
  } 
  
  `