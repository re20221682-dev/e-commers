"use client";
import React, { createContext, useEffect, useState } from "react";
import getWishlist from "../api/getWishlist";


export let wishlistContext = createContext({});

export default function WishlistContextProvider({ children }: { children: React.ReactNode }) {
    const [wishlistData, setWishlistData] = useState<any[]>([]);
    const [numOfWishlistItems, setNumOfWishlistItems] = useState(0);

    async function getData() {
        const data = await getWishlist();

        setWishlistData(data || []);
        setNumOfWishlistItems(data ? data.length : 0);
    }

    useEffect(() => {
        getData();
    }, []);

    return (
        <wishlistContext.Provider value={{ wishlistData, numOfWishlistItems, setWishlistData, setNumOfWishlistItems }}>
            {children}
        </wishlistContext.Provider>
    );
}