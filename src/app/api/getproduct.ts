import { product } from "@/types/product.type";
import { getMyToken } from "./getMyToken";

export default async function getAllproducts(): Promise<product[]>{
    getMyToken()
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products` , {method:"GET" });
    const {data} = await response.json()

    return data
}