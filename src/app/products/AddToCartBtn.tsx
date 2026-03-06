"use client";
import { Button } from '@/components/ui/button';
import React, { useContext } from 'react';
import { toast } from 'sonner';
import { addItemToCart } from '../api/addtoCart';

export default function AddToCartBtn({ productId }: { productId: string }) {

    async function handleAddItem() {
        const data = await addItemToCart(productId)

        console.log(data);

        if (data.status == "success") {
            toast.success("product added", { position: "top-center" })

            setNumOfCartItems(data.numOfCartItems)
            setCartData(data.data)


        } else {
            toast.error("error", { position: "top-center" })
        }
    }
    return <>
        <Button onClick={handleAddItem}>
            <i className="fa-solid fa-plus"></i> Add to cart
        </Button>


    </>
}