"use client";
import React from 'react'
import { SessionProvider } from 'next-auth/react';
import CartContextProvider from '../context/CartContext';


export default function MySessionProvider({children} : {children : React.ReactNode}) {
  return <SessionProvider>
    <CartContextProvider>
      
 {children} 

    </CartContextProvider>
    
  </SessionProvider>
}