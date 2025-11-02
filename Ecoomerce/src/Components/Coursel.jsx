// ✅ Import React (functional component version)
import React from "react";

// ✅ Import Swiper components and styles
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/autoplay";

// ✅ Import Swiper modules
import { Autoplay } from "swiper/modules";

// ✅ Define the Swiper banner component
export default function SwiperBanner() {
  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay]}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        loop={true}
        slidesPerView={1}
        spaceBetween={0}
        className="w-full"
      >
        <SwiperSlide>
          <img
            src="/1.jpg"
            alt="Happy couple shopping together"
            className="h-[690px] w-full object-cover"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="/5.png"
            alt="Supermarket cart on blue background"
            className="h-[690px] w-full object-cover"
          />
        </SwiperSlide>

        <SwiperSlide>
          <img
            src="/3.jpg"
            alt="Shopping bags with offers"
            className="h-[690px] w-full object-cover"
          />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
