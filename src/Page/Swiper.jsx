import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Scrollbar } from 'swiper/modules';

export default function App() {
    return (
        <>
            <div className="container">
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
                    <SwiperSlide className='bg-slate-600'>Slide 1</SwiperSlide>
                    <SwiperSlide className='bg-slate-600'>Slide 2</SwiperSlide>
                    <SwiperSlide className='bg-slate-600'>Slide 3</SwiperSlide>
                    <SwiperSlide className='bg-slate-600'>Slide 4</SwiperSlide>
                    <SwiperSlide className='bg-slate-600'>Slide 5</SwiperSlide>
                    <SwiperSlide className='bg-slate-600'>Slide 6</SwiperSlide>
                    <SwiperSlide className='bg-slate-600'>Slide 7</SwiperSlide>
                    <SwiperSlide className='bg-slate-600'>Slide 8</SwiperSlide>
                    <SwiperSlide className='bg-slate-600'>Slide 9</SwiperSlide>
                </Swiper>
            </div>
        </>
    );
}
