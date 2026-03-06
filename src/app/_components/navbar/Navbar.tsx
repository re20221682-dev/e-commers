"use client";
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { useContext } from 'react';
import { cartContext } from '@/app/_context/CartContext';
import { wishlistContext } from '@/app/_context/WishListContext';


export default function Navbar() {

    function handelLogout() {
        signOut({ redirect: true, callbackUrl: "/login" })
    }

    const { numOfCartItems } = useContext(cartContext);
    const { numOfWishlistItems } = useContext(wishlistContext);

    let session = useSession()
    console.log("session", session);


    return <>
        <nav className='bg-slate-200'>
            <div className="container flex justify-between items-center py-4 w-full md:w-[80%] mx-auto">
                <div className="left ">
                    <ul className='flex gap-x-4 items-center'>
                        <li><Link href="/" className='font-bold text-2xl'><i className="fa-solid text-green-600 fa-cart-arrow-down"></i>fresh cart</Link></li>
                        <li><Link href="/">Home</Link></li>


                        <li className='relative'>
                            <span className='bg-red-500 text-white text-sm absolute p-1 rounded-2xl -right-2 -top-5'> {numOfCartItems} </span>
                            <Link href="/carts">Carts</Link>
                        </li>


                        <li><Link href="/products">products</Link></li>
                        <li><Link href="/categories">Categories</Link></li>
                        <li><Link href="/brands">Brands</Link></li>


                        <li className='relative'>
                            <span className='bg-red-500 text-white text-sm absolute p-1 rounded-2xl -right-2 -top-5'> {numOfWishlistItems} </span>
                            <Link href="/wishlist">WishList</Link>
                        </li>

                    </ul>
                </div>
                <div className="right">
                    <ul className='flex gap-x-4'>
                        <li><i className='fa-brands fa-facebook'></i></li>
                        <li><i className='fa-brands fa-youtube'></i></li>
                        <li><i className='fa-brands fa-twitter'></i></li>
                        <li><i className='fa-brands fa-linkedin'></i></li>
                        <li><i className='fa-brands fa-instagram'></i></li>

                        {session.data ?
                            <li><Button onClick={handelLogout}>signout</Button></li> : <>

                                <li><Link href="/register">Register</Link></li>
                                <li><Link href="/login">login</Link></li>
                            </>
                        }


                    </ul>
                </div>
            </div>

        </nav>
    </>
}