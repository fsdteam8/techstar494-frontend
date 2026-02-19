"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const AddPurchaseModal = dynamic(
  () => import("@/components/shared/modals/purchase/add-purchase-modal"),
  { ssr: false }
);

interface CartItem {
  _id: string;
  userId: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  product: {
    _id: string;
    name: string;
    photo: string[];
  };
  quantity: number;
  unit: string;
  pricePerUnit: number;
  createdAt: string;
  updatedAt: string;
}

interface CartResponse {
  success: boolean;
  message: string;
  cart: CartItem[];
}

export default function CartPage() {
  const { data: session, status } = useSession();
  const token = session?.user?.accessToken;
  const router = useRouter();
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);

  const getAuthHeaders = () => ({
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  });

  // Fetch cart items with TanStack
  const { data, isLoading } = useQuery<CartResponse>({
    queryKey: ["carts"],
    queryFn: async () => {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/cart`,
        { headers: getAuthHeaders() }
      );
      if (!res.ok) throw new Error("Failed to fetch cart");
      const data: CartResponse = await res.json();
      return data;
    },
    enabled: status === "authenticated",
  });

  const cartItems = data?.cart || [];

  // Mutations
  const updateQuantityMutation = useMutation({
    mutationFn: async ({
      itemId,
      newQuantity,
    }: {
      itemId: string;
      newQuantity: number;
    }) => {
      return fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/cart/${itemId}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({ quantity: newQuantity }),
      });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["carts"] }),
  });

  const updateQuantityMutationDecrease = useMutation({
    mutationFn: async ({
      itemId,
      newQuantity,
    }: {
      itemId: string;
      newQuantity: number;
    }) => {
      return fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/cart/decrease/${itemId}`, {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify({ quantity: newQuantity }),
      });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["carts"] }),
  });

  const removeItemMutation = useMutation({
    mutationFn: async (itemId: string) => {
      return fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/cart/remove/${itemId}`,
        {
          method: "DELETE",
          headers: getAuthHeaders(),
        }
      );
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["carts"] }),
  });

  // ✅ auto-calculate from all items
  const selectedCartItems = cartItems;
  const subtotal = selectedCartItems.reduce(
    (sum, i) => sum + i.pricePerUnit * i.quantity,
    0
  );
  const shipping = subtotal > 0 ? 15 : 0;
  const total = subtotal + shipping;

  const onPurchaseButtonClicked = () => {
    if (!token) {
      router.push("/login");
      return;
    }
    setOpen((p) => !p);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <h1 className="text-2xl font-bold text-gray-900">My Cart</h1>
              <Badge
                variant="secondary"
                className="bg-purple-100 text-purple-700 rounded-full px-3 py-1"
              >
                {cartItems.length}
              </Badge>
            </div>

            {cartItems.length === 0 ? (
              <Card className="p-8 text-center bg-white">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Your cart is empty
                </h3>
                <p className="text-gray-600">Add some items to get started!</p>
              </Card>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <Card key={item._id} className="p-6 bg-[#f0edfa] w-full ">
                    <div className="flex justify-between items-center gap-16">
                      <div className="flex items-start gap-4 flex-1">
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="font-semibold text-gray-900 mb-2">
                                    {item.product.name}
                                  </h3>
                                  <div className="flex gap-2 mb-4">
                                    <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                                      Relaxing
                                    </Badge>
                                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                                      High Potency
                                    </Badge>
                                  </div>
                                </div>
                                <div className="text-xl font-bold text-gray-900">
                                  $
                                  {(item.pricePerUnit * item.quantity).toFixed(
                                    2
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center justify-between w-full">
                                <div className="flex items-center gap-3">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      updateQuantityMutationDecrease.mutate({
                                        itemId: item._id,
                                        newQuantity: 1,
                                      });
                                    }}
                                    className="h-8 w-8 p-0"
                                    disabled={
                                      item.quantity <= 1 ||
                                      updateQuantityMutationDecrease.isPending
                                    }
                                  >
                                    <Minus className="h-4 w-4" />
                                  </Button>
                                  <span className="font-medium min-w-[20px] text-center">
                                    {item.quantity}
                                  </span>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                      updateQuantityMutation.mutate({
                                        itemId: item._id,
                                        newQuantity: 1,
                                      });
                                    }}
                                    className="h-8 w-8 p-0"
                                    disabled={updateQuantityMutation.isPending}
                                  >
                                    <Plus className="h-4 w-4" />
                                  </Button>
                                </div>

                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    removeItemMutation.mutate(item._id)
                                  }
                                  className="text-gray-500 hover:text-red-500"
                                >
                                  Remove
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="p-6 border border-gray-200 sticky top-24 bg-[#f0edfa]">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              {selectedCartItems.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No items in cart</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {selectedCartItems.map((item) => (
                      <div key={item._id} className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
                          {item.product.photo?.[0] ? (
                            <Image
                              src={item.product.photo[0] || "/placeholder.svg"}
                              alt={item.product.name}
                              width={48}
                              height={48}
                              className="object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-purple-100 rounded-lg" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm text-gray-900">
                            {item.product.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            Amount: {item.quantity}
                            {item.unit}
                          </div>
                        </div>
                        <div className="font-semibold text-gray-900">
                          ${(item.pricePerUnit * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-3 mb-6 pt-4 border-t border-gray-200">
                    <div className="flex justify-between text-gray-600">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span>${shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t border-gray-200">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    onClick={onPurchaseButtonClicked}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 text-base font-semibold"
                    disabled={selectedCartItems.length === 0}
                  >
                    Pay With Stripe
                  </Button>
                </>
              )}

              {/* ✅ kept your condition unchanged */}
              {token && (
                <AddPurchaseModal
                  open={open}
                  onOpenChange={setOpen}
                  token={token}
                />
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
