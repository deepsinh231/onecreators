import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay,Scrollbar } from 'swiper/modules';


export default function Swiper_Servi({
    className
}) {
    return (
        <Swiper
            effect="fade"
            slidesPerView={1}
            spaceBetween={10}
            loop={true}
            autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
            pagination={{
                clickable: true,
            }}
            breakpoints={{
                640: {
                    slidesPerView: 6,
                    spaceBetween: 10,
                },
                768: {
                    slidesPerView: 7,
                    spaceBetween: 12,
                },
                1024: {
                    slidesPerView: 8,
                    spaceBetween: 13,
                },
                1200: {
                    slidesPerView: 10,
                    spaceBetween: 13,
                },
                1300: {
                    slidesPerView: 4,
                    spaceBetween: 1,
                },
                1700: {
                    slidesPerView: 8,
                    spaceBetween: 13,
                },
                1800: {
                    slidesPerView: 9,
                    spaceBetween: 13,
                },
                1900: {
                    slidesPerView: 10,
                    spaceBetween: 13,
                },
            }}
            modules={[Scrollbar,Autoplay]}
            className={`mySwiper ${className}`}
        >
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
            <SwiperSlide className='w-[100px] h-[330px]'><img className='w-full pr-[39px]' src={window.location.origin + '/Our services img.webp'} alt="" /></SwiperSlide>
        </Swiper>
    )
}
