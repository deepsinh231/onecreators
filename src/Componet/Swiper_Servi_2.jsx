import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Autoplay, Scrollbar, Pagination } from 'swiper/modules';
import "../Page/styles.css";
import styled from 'styled-components';
import { Link } from 'react-router-dom';




export default function Swiper_Servi() {
    const serviceimgslide = [
        { name: "My bok", url: "my-bok", path: "my-bok.webp" },
        { name: "Czysty Foods", url: "czysty-foods-brand-product-design", path: "Czysty_foods.webp1.webp" },
        { name: "Astral Legends", url: "astral-legends", path: "Astral_legends.webp1.webp" },
        { name: "Ninos Preschool", url: "ninos-preschool", path: "ninos-preschool.webp" },
        { name: "United Care", url: "united-care", path: "united-care.webp" },
        { name: "Twpa Foods", url: "twpa-foods", path: "twpa-foods.webp" },
        { name: "ui ux design", url: "ui-ux-design", path: "ui-ux-design.webp" },
    ]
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
                {serviceimgslide && serviceimgslide.map((slidedata) => (
                    <SwiperSlide key={slidedata.name} className='relative justify-start flex-col'>
                        <Link to={`/portfolio/${slidedata.url}`} className="overflow-hidden">
                            <img loading="lazy" className='w-full sm:h-auto hover:scale-[1.05] transition' src={window.location.origin + `/projects/${slidedata.path}`} alt={`${slidedata.name}`} />
                        </Link>
                    </SwiperSlide>
                ))}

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
