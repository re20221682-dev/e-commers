import productDetails from '@/app/api/productdetails';
import { Button } from '@/components/ui/button';
import { CardFooter } from '@/components/ui/card';
import React from 'react'

export default async function Details({ params }: any) {

  let { details } = await params


  let data = await productDetails(details);
  console.log(data);

  return (
    <div>
      <h1>product details</h1>
      <div className="container w-[80%] mx-auto">
        <div className='flex flex-wrap items-center'>
        <div className='w-full md:w-1/4'>
          <img src={data.imageCover} alt='' />
        </div>
        <div className='w-full md:w-3/4'>
          <h2>{data.title}</h2>
          <p>{data.description}</p>
          <h5>{data.category.name}</h5>
          <CardFooter>
            <div className='flex justify-between w-full'>
              <h6>{data.price} EGP</h6>
              <p><i className='fa fa-star text-yellow-300'></i>{data.ratingsAverage}</p>
            </div>
          </CardFooter>
          <Button className='w-full mt-3'><i className="fa-solid fa-plus"></i> Add to cart</Button>
        </div>
      </div>
      </div>
    </div>
  )
}