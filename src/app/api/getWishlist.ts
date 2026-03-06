import axios from "axios";
import { getMyToken } from "./getMyToken";

export default async function getWishlist() {
    try {
        const token = await getMyToken();
        if (!token) return [];

        const response = await axios.get(
            "https://ecommerce.routemisr.com/api/v1/wishlist",
            { headers: { token } }
        );

        const items = response.data?.data ?? [];
        return Array.isArray(items) ? items : [];
    } catch (err) {
        console.log(err);
        return [];
    }
}