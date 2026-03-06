
"use client"
import { Autoplay, Pagination } from 'swiper/modules';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';



type SliderProps = {
    imgList: string[];
    slidesperView?: number;
}
export default function MySlider( { imgList , slidesperView =1 }:SliderProps) {
    return (
        <Swiper
            spaceBetween={0}
            slidesPerView={slidesperView}
            modules={[Autoplay, Pagination]}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4000 }}>

            {imgList.map((src: any, ind: any) => {
                return (
                    <SwiperSlide>
                        <Image
                            src={src}
                            width={300}
                            height={100}
                            className='h-75 w-full'
                            alt="" />
                    </SwiperSlide>
                );
            })}
        </Swiper>
        )

}
