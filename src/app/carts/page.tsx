"use client";
import Image from "next/image";
import { useContext } from "react";
import { ArrowLeft, Minus, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { UpdateCount } from "./UpdateCount.action";
import { toast } from "sonner";
import { clearCart, deleteItem } from "./deleteitem.action";
import { product } from "@/types/product.type";
import { cartContext } from "../context/CartContext";

export default function CartsPage() {
  const { numOfCartItems, cartData, setNumOfCartItems, setCartData } = useContext(cartContext);
  console.log(numOfCartItems, cartData);

  type cartDataItem = {
    count: number,
    price: number,
    product: product
  }

  async function handelCountUpdate(productId: string, count: number) {
    toast.promise(() => UpdateCount(productId, count), {
      success: function (res) {
        setCartData(res.data);
        setNumOfCartItems(res.numOfCartItems);
        return "Updated successfully";
      },
      loading: "Updating...",
      error: "Error updating",
      position: "top-center",
      richColors: true
    });
  }

  async function handelDeleteItem(productId: string) {
    const res = await deleteItem(productId);
    setCartData(res.data);
    setNumOfCartItems(res.numOfCartItems);
    toast.success("Deleted successfully", { position: "top-center" });
  }

  async function handelClear() {
    const res = await clearCart();
    setNumOfCartItems(0);
    setCartData(null);
  }

  return (
    <div className="min-h-screen bg-blue-200 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-950 mb-8">Shopping Cart</h1>

        <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start lg:gap-y-8">
          {/* Cart Items List */}
          <div className="lg:col-span-8">
            <div className="bg-blue-300 shadow sm:rounded-lg overflow-hidden border border-gray-200">
              <ul role="list" className="divide-y divide-gray-200">
                {cartData?.products.map((item: cartDataItem) => (
                  <li key={item.product._id} className="flex py-6 px-4 sm:px-6 hover:bg-gray-50 transition-colors">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <Image
                        src={item.product.imageCover}
                        alt={item.product.title}
                        width={96}
                        height={96}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <div className="ml-4 flex flex-1 flex-col">
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3 className="cursor-pointer hover:underline">{item.product.title}</h3>
                        <p className="ml-4 font-bold text-green-600">${item.product.price}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{item.product.brand.name}</p>
                      <p className="mt-1 text-sm text-gray-400">{item.product.category.name}</p>

                      <div className="flex flex-1 items-end justify-between text-sm mt-4">
                        <div className="flex items-center space-x-2 border rounded-md p-1 bg-white">
                          <button
                            type="button"
                            className="p-1 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                            aria-label="Decrease quantity"
                            onClick={() => handelCountUpdate(item.product._id, item.count - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </button>

                          <span className="font-medium text-gray-900 w-8 text-center">{item.count}</span>

                          <button
                            type="button"
                            className="p-1 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                            aria-label="Increase quantity"
                            onClick={() => handelCountUpdate(item.product._id, item.count + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="flex">
                          <button
                            type="button"
                            className="flex items-center bg-red-600 text-red-950 hover:text-red-500 hover:bg-red-700 font-medium transition-colors"
                            onClick={() => handelDeleteItem(item.product._id)}
                          >
                            <Trash2 className="h-4 w-4 mr-1" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <Link href="/" className="inline-flex items-center text-blue-950 hover:text-indigo-500 font-medium">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Continue Shopping
              </Link>

              <button
                type="button"
                className="inline-flex items-center bg-red-500 text-red-950 hover:text-red-950 hover:bg-red-600  font-medium border border-red-200 rounded-md px-4 py-2"
                onClick={handelClear}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4 mt-8 lg:mt-0">
            <div className="bg-white shadow sm:rounded-lg overflow-hidden border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-blue-950 border-b border-gray-200 pb-4 mb-6">Order Summary</h2>

              {/* Items Breakdown */}
              <div className="space-y-4">
                {cartData?.products.map((item) => (
                  <div key={item.product._id} className="flex justify-between items-center border-b border-gray-100 pb-3">
                    <div>
                      <p className="text-sm font-medium text-gray-700">{item.product.title}</p>
                      <p className="text-xs text-gray-400">Qty: {item.count}</p>
                    </div>
                    <p className="text-sm font-bold text-gray-900">${(item.count * item.product.price).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="mt-6 border-t border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>${cartData?.totalCartPrice}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Shipping</span>
                  <span>$10.00</span>
                </div>
                <div className="flex justify-between text-base font-bold text-gray-900 mt-2">
                  <span className="text-blue-950">Total</span>
                  <span>${cartData ? cartData.totalCartPrice + 10 : 0}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <div className="mt-6">
                <Link
                  href={"/payment"}
                  className="w-full flex items-center justify-center rounded-full border border-transparent bg-blue-950 hover:bg-blue-700 px-6 py-3 text-base font-medium text-white transition-colors"
                >
                  Proceed to Payment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
