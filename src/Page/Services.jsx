import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import { Scrollbar } from 'swiper/modules';

// import './styles.css';


export default function Services() {
    return (
        <div className="bg-black py-16 ">
            <div className="container">
                <div className="mb-6">
                    <h1 className='text-white py-2 stext-black Looking-front font-bold leading-tight'>Our services</h1>
                    <p className='text-lg md:text-xl font-normal pb-4 text-white '>We offer a complete spectrum of services.</p>
                </div>
                <div className="">
                    <Swiper
                        effect="fade"
                        slidesPerView={1}
                        spaceBetween={10}
                        loop={true}
                        pagination={{
                            clickable: true,
                        }}
                        breakpoints={{
                            640: {
                                slidesPerView: 2,
                                spaceBetween: 10,
                            },
                            768: {
                                slidesPerView: 4,
                                spaceBetween: 12,
                            },
                            1024: {
                                slidesPerView: 4,
                                spaceBetween: 13,
                            },
                        }}
                        modules={[Scrollbar]}
                        className="mySwiper"
                    >
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 1</SwiperSlide>
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 2</SwiperSlide>
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 3</SwiperSlide>
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 4</SwiperSlide>
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 5</SwiperSlide>
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 6</SwiperSlide>
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 7</SwiperSlide>
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 8</SwiperSlide>
                        <SwiperSlide className='h-80 flex justify-center items-center w-full bg-slate-600'>Slide 9</SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </div>
    )
}
