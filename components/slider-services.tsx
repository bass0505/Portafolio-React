"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { serviceData } from "@/data";

const SliderServices = () => {
  return (
    <div className="overflow-x-hidden">
      <Swiper
        breakpoints={{
          320: { slidesPerView: 1.05, spaceBetween: 15 }, 
          768: { slidesPerView: 1.1, spaceBetween: 20 },  
          1024: { slidesPerView: 1, spaceBetween: 30 },   
        }}
        freeMode={true}
        pagination={{ clickable: true }}
        modules={[Pagination, FreeMode]}
        className="w-full py-12"
      >
        {serviceData.map((item, index) => (
          <SwiperSlide key={index} className="flex justify-center">
            <div className="flex flex-col items-center justify-center p-8 h-[450px] w-[450px] rounded-full bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-500 text-white shadow-2xl hover:scale-105 hover:shadow-3xl transition-transform duration-300">
              <div className="text-7xl mb-5">{item.icon}</div>
              <h3 className="font-bold text-2xl mb-3 text-center">{item.title}</h3>
              <p className="text-lg text-center leading-relaxed">{item.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default SliderServices;
