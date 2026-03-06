import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../node_modules/@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import MySessionProvider from "./_providers/MySessionProvider";
import Navbar from "./_components/navbar/Navbar";
import WishlistContextProvider from "./_context/WishListContext";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >



        <MySessionProvider>
          {/*start navbar*/}
          <Navbar />
          {/*end navbar*/}
          {/* start wishlist */}
          <WishlistContextProvider>
            {children}  {/*all components*/}
          </WishlistContextProvider>
           {/* end wishlist */}
          <Toaster />
        </MySessionProvider>


      </body>
    </html>
  );
}