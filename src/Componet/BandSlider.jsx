import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Scrollbar } from 'swiper/modules';
import { imglogo } from '../Data/Date'
import styled from 'styled-components';

export default function BandSlider() {
    return (
        <Contaisns className="">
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