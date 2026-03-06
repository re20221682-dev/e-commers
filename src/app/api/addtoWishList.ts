
import axios from "axios";
import { getMyToken } from "./getMyToken";

export default async function addToWishlist(productId: string) {
    try {
        const token = await getMyToken();
        if (!token) return;

        const res = await axios.post(
            "https://ecommerce.routemisr.com/api/v1/wishlist",
            { productId },
            { headers: { token } }
        );

        return res.data;
    } catch (err) {
        console.log(err);
    }
}