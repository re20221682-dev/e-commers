"use client";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { createCashOrder, createVisaOrder, shippingAddressType } from "./payment.action";
import { cartContext } from './../_context/CartContext';
import { toast } from "sonner";

export default function PaymentPage() {
    const form = useForm({
        defaultValues: {
            details: "",
            phone: "",
            city: "",
            type: "cash"
        },
    });

    const { cartId, setNumOfCartItems, setCartData } = useContext(cartContext);

    async function handelPayment(value: any) {
        const userData: shippingAddressType = {
            shippingAddress: {
                city: value.city,
                phone: value.phone,
                details: value.details
            }
        };

        if (value.type === "cash") {
            const res = await createCashOrder(cartId, userData);
            if (res.status === "success") {
                setNumOfCartItems(0);
                setCartData(null);
                toast.success("Order created successfully!", { position: "top-center" });
            } else {
                toast.error("Something went wrong");
            }
        } else {
            const res = await createVisaOrder(cartId, userData);
            window.open(res.session.url);
        }
    }

    return (

        <div className="max-w-3xl mx-auto mt-12 p-8 bg-white shadow-lg rounded-lg">
            <h1 className="text-3xl font-bold mb-6 text-center">Payment Details</h1>

            <form
                onSubmit={form.handleSubmit(handelPayment)}
                className="space-y-5"
            >
                <div>
                    <label className="block mb-1 font-medium">City</label>
                    <input
                        {...form.register("city", { required: true })}
                        className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your city"
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Phone</label>
                    <input
                        {...form.register("phone", { required: true })}
                        className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your phone number"
                    />
                </div>

                <div>
                    <label className="block mb-1 font-medium">Address Details</label>
                    <textarea
                        {...form.register("details", { required: true })}
                        className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your full address"
                    />
                </div>

                {/* Payment Type */}

                <div>
                    <label className="block mb-2 font-medium">Payment Type</label>
                    <div className="flex gap-4">
                        <label className={`flex-1 border rounded-md p-3 text-center cursor-pointer transition-colors 
                ${form.watch("type") === "cash" ? "border-blue-600 bg-blue-50" : "border-gray-300"}`}>
                            <input
                                type="radio"
                                value="cash"
                                {...form.register("type")}
                                className="hidden"
                            />
                            Cash on Delivery
                        </label>

                        <label className={`flex-1 border rounded-md p-3 text-center cursor-pointer transition-colors 
                ${form.watch("type") === "visa" ? "border-blue-600 bg-blue-50" : "border-gray-300"}`}>
                            <input
                                type="radio"
                                value="visa"
                                {...form.register("type")}
                                className="hidden"
                            />
                            Visa / Credit Card
                        </label>
                    </div>
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-semibold py-3 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Pay Now
                </button>
            </form>
        </div>
    );
}