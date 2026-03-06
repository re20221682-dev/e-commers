import { category } from "@/types/product.type";

export default async function getAllCategories() : Promise<category[]> {
    let response = await fetch(
        `https://ecommerce.routemisr.com/api/v1/categories`, 
        { method: "GET" ,next:{revalidate:30} }
    );
    let { data } = await response.json();

    return data;
}