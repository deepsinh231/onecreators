import React, { useRef, useState } from 'react';
import { Virtual, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './styles.css';

export default function App() {
    const [swiperRef, setSwiperRef] = useState(null);
    const appendNumber = useRef(500);
    const prependNumber = useRef(1);
    const [slides, setSlides] = useState(
        Array.from({ length: 8 }).map((_, index) => `Slide ${index + 1}`)
    );

    const prepend = () => {
        setSlides([
            `Slide ${prependNumber.current - 2}`,
            `Slide ${prependNumber.current - 1}`,
            ...slides,
        ]);
        prependNumber.current = prependNumber.current - 2;
        swiperRef.slideTo(swiperRef.activeIndex + 2, 0);
    };

    const append = () => {
        setSlides([...slides, 'Slide ' + ++appendNumber.current]);
    };

    const slideTo = (index) => {
        swiperRef.slideTo(index - 1, 0);
    };

    return (
        <>
            <div className="flex">
                {/* <div className="container"></div> */}
                <Swiper
                    modules={[Virtual, Navigation, Pagination]}
                    onSwiper={setSwiperRef}
                    slidesPerView={4}
                    centeredSlides={false}
                    spaceBetween={20}
                    loop={true}
                    pagination={{
                        type: '',
                    }}
                    // navigation={true}
                    virtual
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        768: {
                            slidesPerView: 4,
                            spaceBetween: 40,
                        },
                        1024: {
                            slidesPerView:4,
                            spaceBetween: 10,
                        },
                    }}
                    className="mySwiper"
                >
                    {/* {slides.map((slideContent, index) => (
                        <SwiperSlide key={slideContent}  virtualIndex={index}>
                            {slideContent}
                        </SwiperSlide>
                    ))} */}
                    <SwiperSlide className='bg-slate-400'>1</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>2</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>3</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>4</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>5</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>6</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>7</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>8</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>9</SwiperSlide>
                    <SwiperSlide className='bg-slate-400'>10</SwiperSlide>
                </Swiper>
            </div>
        </>
    );
}
