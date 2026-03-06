import axios from "axios";
import { getMyToken } from "./getMyToken";

export default async function deleteFromWishlist(productId: string) {
    try {
        const token = await getMyToken();
        if (!token) return;

        const res = await axios.delete(
            `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
            { headers: { token } }
        );

        return res.data;
    } catch (err) {
        console.log(err);
    }
}