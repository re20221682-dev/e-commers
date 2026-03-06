
import React from 'react'
import img1 from "../../../../public/images/1.jpg"
import img2 from "../../../../public/images/2.jpg"
import img3 from "../../../../public/images/3.jpg"
import img4 from "../../../../public/images/4.jpg"
import img5 from "../../../../public/images/5.jpg"
import Image from 'next/image';
import MySlider from '@/components/MySlider/MySlider';

export default function MainSlider() {
    return (
        <div className='container w-[80%] mx-auto'>
            <div className="flex ">
                <div className='w-3/4'>
                    <MySlider imgList ={[img1.src,img2.src,img3.src]} />
                </div>
                <div className='w-1/4'>
                    <Image src={img4} className='h-[150] object-cover' alt="" />
                    <Image src={img5} className='h-[150] object-cover' alt="" />
                </div>
            </div>
        </div>
    )
}
