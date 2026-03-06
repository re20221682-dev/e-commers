import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import AddToCartBtn from "./AddToCartBtn";
import getAllproducts from "../api/getproduct";
import { product } from "@/types/product.type";
import AddToWishlistBtn from "./AddToWishListBtn";

export default async function Products() {
  const data = await getAllproducts();

  return (
    <>
      <h1 className="text-3xl font-bold text-center mb-8">Products Page</h1>
      <div className="container mx-auto md:w-[80%]">
        <div className="flex flex-wrap">
          {data.map((product: product, indx) => (
            <Card key={indx} className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 p-2 relative">



              <Link href={`/products/${product.id}`}>
                <Card className="px-2 relative">
                  <CardHeader className="relative">

                    <CardTitle>
                      <Image
                        width={100}
                        height={100}
                        className="w-full"
                        src={product.imageCover}
                        alt={product.title}
                      />
                    </CardTitle>

                    <CardDescription>{product.category.name}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <p className="font-bold line-clamp-1">{product.title}</p>
                  </CardContent>

                  <CardFooter>
                    <div className="flex justify-between w-full">
                      <h6>{product.price} EGP</h6>
                      <p>
                        <i className="fa fa-star text-yellow-300"></i> {product.ratingsAverage}
                      </p>
                    </div>
                  </CardFooter>
                </Card>
              </Link>

              {/* Add to Cart Button */}
              <AddToCartBtn productId={product._id} />

              {/* Wishlist Button */}
              <div className="absolute top-2 right-2">
                <AddToWishlistBtn productId={product._id} />

              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}