import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import styled from 'styled-components';
import { Button, LineYellow } from '../Componet';


export default function App() {
  const [state, setstate] = useState(0)
  //  "/AR-VR-Application-development.png";
  const onAutoplayTimeLeft = (s, time, progress) => {
    setstate(`${(1 + (100 * (1 - progress)))}%`)
  };
  return (

    <HedSlid className='ds'>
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

        <SwiperSlide className='clas'>
          <div className="flex items-center overflow-hidden max-w-[940px] px-5 mx-auto h-full">
            <div className="">
              <div className="lineYellow">
                <LineYellow></LineYellow>
              </div>
              <div className="text-white leading-[62px] text-[64px] anmiat font-bold">Elevating <br /> realities with<br /> quality</div>
              <div className="btn-hed mt-[118px] ">
                <Button>Let's talk</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className='clas'>
          <div className="flex items-center overflow-hidden max-w-[940px] px-5 mx-auto h-full">
            <div className="">
              <div className="lineYellow">
                <LineYellow></LineYellow>
              </div>
              <div className="text-white leading-[62px] text-[64px] anmiat font-bold">Elevating <br /> realities with<br /> quality</div>
              <div className="btn-hed mt-[118px] ">
                <Button>Let's talk</Button>
              </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide className='clas'>
          <div className="flex items-center overflow-hidden max-w-[940px] px-5 mx-auto h-full">
            <div className="">
              <div className="lineYellow">
                <LineYellow></LineYellow>
              </div>
              <div className="text-white leading-[62px] text-[64px] anmiat font-bold">Elevating <br /> realities with<br /> quality</div>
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
.swiper {
  width: 100%;
  // max-height: 660px;
  // height: 660px;
}
.clas{
  width: 100%;
  max-height: 660px;
  height: 660px;
  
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