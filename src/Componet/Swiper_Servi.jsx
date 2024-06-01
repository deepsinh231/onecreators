import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Scrollbar, Pagination } from 'swiper/modules';
import { FaAngleRight } from "react-icons/fa6";
import "../Page/styles.css";
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Our_services } from '../Data/Our_services';




export default function Swiper_Servi() {
  return (
    <Contain>
      <Swiper
        effect="fade"
        slidesPerView={'auto'}
        spaceBetween={10}
        loop={true}
        mousewheel={true}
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
        {Our_services.map((key, index) => (
          <SwiperSlide key={key.Our_services_Link + index} className='relative  justify-start flex-col card-ser '>
            <Link to={key.Our_services_Link}>
              <img className='absolute -z-10 img-slider' title={key.Our_services_name} src={window.location.origin + key.Our_services_img} alt={`${key.Our_services_name}`} />
              <div className="pd-10s px-10 py-5">key
                <div className="icon py-[20px] relative">
                  <span className='dots-ser'></span>
                  <img src={window.location.origin + key.Our_services_Icon} className='text-white  !w-[3.4rem] !h-[3.4rem] relative z-[2]' alt={key.Our_services_name} />
                </div>
                <p className='text-white text-fots pb-5 text-2xl sm:pb-10 sm:h-[100px] h-[70px] font-semibold'>{key.Our_services_name}</p>
                <div className="text-white">
                </div>
                <div>
                  <Link to={key.Our_services_Link} className='btn-ser'><p className='abc12'>View&nbsp;details</p>&nbsp;<FaAngleRight className='svgIcon' /></Link>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}

      </Swiper>
    </Contain>
  )
}

const Contain = styled.div`
.card-ser:hover .dots-ser::after {
    transform: translateX(-30px) translateY(-50px);
  }
  

  .card-ser:hover .abc12 {
    width: auto;
    color: white;
  }
.swiper {
    width: 200%;
    height: 100%;
}
.swiper-wrapper{
      width: 100%;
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
