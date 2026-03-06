// "use client";
// import React, { createContext, useEffect, useState } from "react";
// import { getUserCart } from "../api/getCartData";

// export let cartContext = createContext({})

// export default function CartContextProvider({ children }: { children: React.ReactNode }) {

//     const [cartData, setCartData] = useState(null)
//     const [numOfCartItems, setNumOfCartItems] = useState(0)
//     const [cartId, setcartId] = useState(null)

//     async function getData() {
//         const userDataCart = await getUserCart()

//         console.log("userDataCart", userDataCart);

//         setCartData(userDataCart.data)

//         setNumOfCartItems(userDataCart.numOfCartItems)

//         setcartId(userDataCart.cartId)


//     }

//     useEffect(function () {

//         getData()

//     }, [])



//     return <cartContext.Provider value={{ cartData, numOfCartItems, cartId, setCartData, setNumOfCartItems }} >


//         {children}


//     </cartContext.Provider>

// }




"use client";

import React, { createContext, useEffect, useState } from "react";
import { getUserCart } from "../api/getCartData";
import { useSession } from "next-auth/react";

export let cartContext = createContext({} as any);

export default function CartContextProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const { status } = useSession();   

    const [cartData, setCartData] = useState(null);
    const [numOfCartItems, setNumOfCartItems] = useState(0);
    const [cartId, setcartId] = useState(null);

    async function getData() {
        const userDataCart = await getUserCart();

        if (!userDataCart) return;  
        setCartData(userDataCart.data);
        setNumOfCartItems(userDataCart.numOfCartItems);
        setcartId(userDataCart.cartId);
    }

    useEffect(() => {
        if (status === "authenticated") {  
            getData();
        }
    }, [status]);

    return (
        <cartContext.Provider
            value={{ cartData, numOfCartItems, cartId, setCartData, setNumOfCartItems }}
        >
            {children}
        </cartContext.Provider>
    );
}