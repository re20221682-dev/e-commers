"use client";
import React, { createContext, useEffect, useState } from "react";
import { getUserCart } from "../api/getCartData";


export let cartContext = createContext({})

export default function CartContextProvider({ children }: { children: React.ReactNode }) {

    const [cartData, setCartData] = useState(null)
    const [numOfCartItems, setNumOfCartItems] = useState(0)
    const [cartId, setcartId] = useState(null)

    async function getData() {
        const userDataCart = await getUserCart()

        console.log("userDataCart", userDataCart);

        setCartData(userDataCart.data)

        setNumOfCartItems(userDataCart.numOfCartItems)

        setcartId(userDataCart.cartId)


    }

    useEffect(function () {

        getData()

    }, [])



    return <cartContext.Provider value={{ cartData, numOfCartItems, cartId, setCartData, setNumOfCartItems }} >


        {children}


    </cartContext.Provider>

}