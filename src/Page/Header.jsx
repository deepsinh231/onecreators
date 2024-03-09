import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import styled from 'styled-components';
import { Button, LineYellow } from '../Componet';
import { Link } from 'react-router-dom';


export default function App() {
  const [state, setstate] = useState(0)
  const deep = [1, 2, 5, 5, 654, 64]
  //  "/AR-VR-Application-development.png";
  const onAutoplayTimeLeft = (s, time, progress) => {
    setstate(`${(1 + (100 * (1 - progress)))}%`)
  };
  return (

    <HedSlid>
      <Swiper
        spaceBetween={30}
        effect={'fade'}
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        onAutoplayTimeLeft={onAutoplayTimeLeft}
        className="mySwiper relative"
      >
        <SwiperSlide className='clas a1'>
          <div className="flex items-center overflow-hidden max-w-[940px] px-5 mx-auto h-full">
            <div className="">
              <div className="lineYellow">
                <LineYellow className="mb-[26px] max-w-[143px] h-[6px]"></LineYellow>
              </div>
              <div className="text-white md:leading-[62px] sm:leading-[50px] leading-[30px] md:text-[64px] sm:text-[45px] text-[28px] anmiat font-bold">Offering custom <br />
                application <br /> development</div>
              <div className="btn-hed mt-[118px] ">
                <Button>Let's talk</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className='clas a2'>
          <div className="flex items-center overflow-hidden max-w-[940px] px-5 mx-auto h-full">
            <div className="">
              <div className="lineYellow">
                <LineYellow className="mb-[26px] max-w-[143px] h-[6px]"></LineYellow>
              </div>
              <div className="text-white md:leading-[62px] sm:leading-[50px] leading-[30px] md:text-[64px] sm:text-[45px] text-[28px]    anmiat font-bold">Elevating <br /> realities with<br /> quality</div>
              <div className="btn-hed mt-[118px] ">
                <Button>Let's talk</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className='clas a3'>
          <div className="flex items-center overflow-hidden max-w-[940px] px-5 mx-auto h-full">
            <div className="">
              <div className="lineYellow">
                <LineYellow className="mb-[26px] max-w-[143px] h-[6px]"></LineYellow>
              </div>
              <div className="text-white md:leading-[62px] sm:leading-[50px] leading-[30px] md:text-[64px] sm:text-[45px] text-[28px] anmiat font-bold">Stunning <br />

                games &amp; obsessive <br /> quality</div>
              <div className="btn-hed mt-[118px] ">
                <Button>Let's talk</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className='clas a4'>
          <div className="flex items-center overflow-hidden max-w-[940px] px-5 mx-auto h-full">
            <div className="">
              <div className="lineYellow">
                <LineYellow className="mb-[26px] max-w-[143px] h-[6px]"></LineYellow>
              </div>
              <div className="text-white md:leading-[62px] sm:leading-[50px] leading-[30px] md:text-[64px] sm:text-[45px] text-[28px] anmiat font-bold">
                Cross-Industry <br /> design solutions for <br /> sustainability</div>
              <div className="btn-hed mt-[118px] ">
                <Button>Let's talk</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className='clas a5'>
          <div className="flex items-center overflow-hidden max-w-[940px] px-5 mx-auto h-full">
            <div className="">
              <div className="lineYellow">
                <LineYellow className="mb-[26px] max-w-[143px] h-[6px]"></LineYellow>
              </div>
              <div className="text-white md:leading-[62px] sm:leading-[50px] leading-[30px] md:text-[64px] sm:text-[45px] text-[28px] anmiat font-bold">
                Bullish  <br />
                digital <br />
                marketing</div>
              <div className="btn-hed mt-[118px] ">
                <Button>Let's talk</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>


        <div className="autoplay-progress " slot="container-end">
          <div style={{ width: state }} className='bg-slate-400'></div>
        </div>
      </Swiper>
    </HedSlid >
  );
}


const HedSlid = styled.div`
@media(prefers-reduced-motion: no-preference) {
  animation: fede-out linear forwards;
  animation-timeline: View();
  /* animation-range: exit; */
  /* animation-range:exit contain;  */
  /* animation-range: exit -200px; */
  /* animation-range: exit-crossing;  */
  animation-range-start: 900px;
  animation-range-end: exit;

  @keyframes fede-out {
    from {
      opacity: 1;
    }

    to {
      opacity: 0;
    }
  }

}
.swiper {
  width: 100%;
}
.clas {
  width: 100%;
  max-height: 660px;
  height: 660px;

}

@media(max-width:900px) {
  .clas {
    width: 100%;
    max-height: 600px;
    height: 600px;
  }
}
@media(max-width:768px) {
  .clas {
    width: 100%;
    max-height: 550px;
    height: 550px;
  }
}
@media(max-width:375px) {
  .clas {
    width: 100%;
    max-height: 510px;
    height: 510px;
  }
}
  
  .swiper-slide img {
    display: block;
    width: 100%;
    height: 80vh;
  }
  .swiper-button-prev,
  .swiper-button-next,
  .swiper-pagination{
    display:none;
  }
  
`