"use client";
import { Button } from "@/components/ui/button";
import addToWishlist from "../api/addtoWishList"
import { toast } from "sonner";

interface AddToWishlistBtnProps {
    productId: string;
}

export default function AddToWishlistBtn({ productId }: AddToWishlistBtnProps) {
    const handleAdd = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        try {
            await addToWishlist(productId);
            toast.success("Added to favorites!", { position: "top-center" });
        } catch {
            toast.error("Failed to add!", { position: "top-center" });
        }
    };

    return (
        <Button onClick={handleAdd}>
            <i className="fa fa-heart text-red-500 text-md border-none bg-transparent outline-none shadow-none p-0"></i>
        </Button>
    );
}