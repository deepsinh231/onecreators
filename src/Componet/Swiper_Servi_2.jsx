import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Scrollbar, Pagination } from 'swiper/modules';
import { FaSlideshare, FaAngleRight } from "react-icons/fa6";
import "../Page/styles.css";
import styled from 'styled-components';
import { Link } from 'react-router-dom';




export default function Swiper_Servi() {

    return (
        <Contain>
            <Swiper
                effect="fade"
                slidesPerView={1.9}
                spaceBetween={5}
                loop={true}
                mousewheel={true}
                breakpoints={{
                    500: {
                        slidesPerView: 1.9,
                        spaceBetween: 10,
                    },
                    640: {
                        slidesPerView: 2.1,
                        spaceBetween: 10,
                    },
                    700: {
                        slidesPerView: 1.7,
                        spaceBetween: 10,
                    },
                    900: {
                        slidesPerView: 1.9,
                        spaceBetween: 10,
                    },
                    1024: {
                        slidesPerView: 1.9,
                        spaceBetween: 20,
                    },
                }}
                autoplay={{
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                pagination={{
                    clickable: true,
                }}
                modules={[Scrollbar, Pagination, Autoplay]}
                className={`mySwiper`}
            >
                <SwiperSlide className='relative justify-start flex-col'>
                    <Link to="">
                        <img className='w-full sm:h-auto' src={window.location.origin + `/Czysty-OC.webp`} alt="" />
                    </Link>
                </SwiperSlide>
                <SwiperSlide className='relative justify-start flex-col'>
                    <Link to="">
                        <img className='w-full sm:h-auto' src={window.location.origin + `/Twpa-OC.webp`} alt="" />
                    </Link>
                </SwiperSlide>
                <SwiperSlide className='relative justify-start flex-col'>
                    <Link to="">
                        <img className='w-full sm:h-auto' src={window.location.origin + `/Czysty-OC.webp`} alt="" />
                    </Link>
                </SwiperSlide>
                <SwiperSlide className='relative justify-start flex-col'>
                    <Link to="">
                        <img className='w-full sm:h-auto' src={window.location.origin + `/Twpa-OC.webp`} alt="" />
                    </Link>
                </SwiperSlide>
            </Swiper>
        </Contain >
    )
}

const Contain = styled.div`
.swiper {
    width: 130%;
    height: 381px;
}
.swiper-wrapper{
      width: 150%;
  }
  @media(max-width:864px) {
    .swiper {
        width: 170%;
    }
    .text-fots{
        font-size:20px
    }
    
  }
  @media(max-width:723px) {
    .swiper {
        width: 200%;   
    }
    .pd-10s{
        padding:10px 20px;
    }
    .text-fots{
        font-size:16px
    }
  }
  @media(max-width:723px) {
    .swiper {
        width: 200%;
    }
  }
  @media(max-width:523px) {
    .swiper {
        width: 230%;
    }
  }
  @media(max-width:423px) {
    .swiper {
        width: 250%;
    }
  }
  @media(max-width:336px) {
    .swiper {
        width: 400%;
    }
  }
  .swiper-slide {
    font-size: 18px;  
    display: flex;
    justify-content: center;
  }
  
  .swiper-slide img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .swiper-slide {
    width: 15%;
  }

  .swiper-pagination {
    display:none;
  }
  
`;
