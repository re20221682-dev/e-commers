"use client";

import { useState, useEffect } from "react";
import { WishListProduct } from "@/types/product.type";
import getWishlist from "../api/getWishlist";
import Image from "next/image";
import deleteFromWishlist from "../api/deletfromwishlist";

export default function WishlistPage() {
    const [wishlistItems, setWishlistItems] = useState<WishListProduct[]>([]);

    useEffect(() => {
        async function fetchData() {
            const items = await getWishlist();
            setWishlistItems(items);
        }
        fetchData();
    }, []);


    const handleDelete = async (id: string) => {
        await deleteFromWishlist(id);
        setWishlistItems(prev => prev.filter(item => item._id !== id));
    };

    if (wishlistItems.length === 0) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <h2 className="text-3xl font-bold mb-4">The favorites list is empty</h2>
            </div>
        );
    }

    return (
        <div className="container pt-20 pb-10 mx-auto py-12 px-4">
            <h1 className="text-4xl font-bold mb-10 text-center">
                Favorites ({wishlistItems.length})
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {wishlistItems.map(item => (
                    <div key={item._id} className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">

                        <div className="relative h-64">
                            <Image
                                src={item.imageCover || "/placeholder.jpg"}
                                alt={item.title}
                                fill
                                className="object-contain p-4"
                            />

                            {/*Delete Button*/}
                            <button
                                onClick={() => handleDelete(item._id)}
                                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full shadow hover:bg-red-600 transition"
                            >
                                <i className="fa fa-trash"></i>
                            </button>
                        </div>

                        {/* Details of Product*/}
                        <div className="p-5">
                            <h3 className="font-semibold text-lg mb-2 line-clamp-2">{item.title}</h3>
                            <p className="text-green-600 font-bold mb-4">
                                {item.price ? `${item.price} EGP` : ""}
                            </p>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}