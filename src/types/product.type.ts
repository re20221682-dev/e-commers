import getWishlist from "@/app/api/getWishlist";

export interface product{
    sold:number;
    images:string[];
    subcategory:subcategory[];
    ratingsQuantity:number;
    _id:string;
    title:string;
    slug:string;
    description:string;
    quantity:number;
    price:number;
    imageCover:string;
    category: category ;
    brand:Brand;
    ratingsAverage: number;
    createdAt:string;
    updatedAt:string;
    id:string;
}

export interface subcategory{
    _id:string;
    name:string;
    slug:string;
    category:string;
}

export interface Brand{
    _id:string;
    name:string;
    slug:string;
    category:string;
}
export interface category{
    _id:string;
    name:string;
    slug:string;
    category:string;
}
export interface WishListProduct {
    _id: string;
    title: string;
    slug: string;
    description?: string;
    quantity: number;
    sold: number;
    price: number;
    priceAfterDiscount?: number;
    imageCover: string;
    images?: string[];
    category: {
        _id: string;
        name: string;
        slug: string;
    };
    brand: {
        _id: string;
        name: string;
        slug: string;
    };
    ratingsAverage?: number;
    ratingsQuatity?: number;
    createdAt: string;
    updatedAt: string;
    __V: number;

}
const wishlistItems: WishListProduct[] = await getWishlist() || [];