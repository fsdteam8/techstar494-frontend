"use client";
import { Button } from "@/components/ui/button";
import ErrorComponent from "@/components/ui/custom/ErrorComponent";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { checkoutSchema, type CheckoutSchemaType } from "@/schema/purchase";
import type { CartResponse } from "@/types/cart";
import useCartStore from "@/zustand/cart";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import CartProduct from "./_components/card-product";
import CheckoutForm from "./_components/checkout-form";
import StripeCheckout from "./_components/StripeCheckout";
import { loadStripe } from "@stripe/stripe-js";
import { useState } from "react";
import { Elements } from "@stripe/react-stripe-js"; // Import Elements here

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ""
);

export interface OrderRequestForDirectPurchase {
  billingInfo: BillingInfo;
  paymentMethod: "Stripe" | "COD" | "Points";
  productId: string;
  couponCode: string;
  unit: string;
  quantity: number;
}

export interface OrderRequestWithCartItems {
  billingInfo: BillingInfo;
  paymentMethod: "Stripe" | "COD" | "Points";
  couponCode: string;
  cartItems: string[];
}

export interface BillingInfo {
  fullName: string;
  address: string;
  email: string;
  phone: string;
  isSaved: boolean;
}

interface Props {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  token: string;
  directPurchase?: boolean;
}

const AddPurchaseModal = ({
  onOpenChange,
  open,
  token,
  directPurchase,
}: Props) => {
  const form = useForm<CheckoutSchemaType>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      paymentMethod: "COD",
    },
  });

  const { price, quantity, name, productImage, productId } = useCartStore();
  const paymentMethod = form.watch("paymentMethod");
  const [isStripeModalOpen, setIsStripeModalOpen] = useState(false);
  const [bookingId, setBookingId] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string>("");
  const [stripeLoading, setStripeLoading] = useState(false);

  const { mutate: mutateDirectPurchase, isPending: isDirectPurchasing } =
    useMutation({
      mutationKey: ["direct-purchase-with-stripe"],
      mutationFn: (reqBody: OrderRequestForDirectPurchase) =>
        fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/order/create-order`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(reqBody),
        }).then(async (res) => {
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.message || "Failed to create order");
          }
          return data;
        }),
      onError: (error) => {
        toast.error(error.message);
      },
      onSuccess: (data) => {
        if (!data.success) {
          toast.error(data.message);
          return;
        }

        if (data.data.paymentMethod === "Stripe") {
          setBookingId(data.data._id);
          setStripeLoading(true);
          payment(data.data._id);
        } else {
          toast.success("Order Successful!");
          onOpenChange(false);
        }
      },
    });

  const { mutate: payment, isPending: isPaymentPending } = useMutation({
    mutationKey: ["payment"],
    mutationFn: (orderId: string) =>
      fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/v1/payment/create-payment`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ orderId }),
        }
      ).then(async (res) => {
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed to create payment");
        }
        return data;
      }),
    onError: (error) => {
      toast.error(error.message);
      setStripeLoading(false);
      setIsStripeModalOpen(false);
    },
    onSuccess: (data) => {
      if (!data.success) {
        toast.error(data.message);
        setStripeLoading(false);
        return;
      }
      setClientSecret(data.clientSecret);
      setStripeLoading(false);
      setIsStripeModalOpen(true);
      onOpenChange(false); // Close the purchase modal when payment is successful
    },
  });

  const { mutate: mutateWithCardItems, isPending: isNonDirectPurchasing } =
    useMutation({
      mutationKey: ["purchase-wtih-cart-data"],
      mutationFn: (reqBody: OrderRequestWithCartItems) =>
        fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/v1/order/create-order-by-cart`,
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(reqBody),
          }
        ).then(async (res) => {
          const data = await res.json();
          if (!res.ok) {
            throw new Error(data.message || "Failed to create order");
          }
          return data;
        }),
      onError: (error) => {
        toast.error(error.message);
      },
      onSuccess: (data) => {
        if (!data.success) {
          toast.error(data.message);
          return;
        }

        if (data.data.paymentMethod === "Stripe") {
          setBookingId(data.data._id);
          setStripeLoading(true);
          payment(data.data._id);
        } else {
          toast.success("Order Successful!");
          onOpenChange(false);
        }
      },
    });

  const { data, isLoading, error, isError } = useQuery<CartResponse>({
    queryKey: ["carts"],
    queryFn: () =>
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }).then((res) => res.json()),
  });

  let content;

  if (isLoading) {
    content = (
      <div className="flex flex-col justify-center items-center">
        <Loader2 className="animate-spin text-primary h-5 w-5" />
        <span className="text-black/60 text-[14px]">Loading Cart data...</span>
      </div>
    );
  } else if (isError) {
    content = <ErrorComponent message={error?.message} />;
  } else if (data?.cart && data.cart.length === 0 && !directPurchase) {
    content = <p>No cart data found</p>;
  } else if ((data?.cart && data.cart.length > 0) || directPurchase) {
    let subtotal;

    if (directPurchase) {
      subtotal = price?.price ?? 0;
    } else {
      subtotal = data!.cart.reduce(
        (prev, curr) => prev + curr.pricePerUnit * curr.quantity,
        0
      );
    }

    const SHIPPING_COST = 30;

    content = (
      <div className="space-y-5">
        <ScrollArea className="min-h-[90px] h-[200px] pr-4">
          {!directPurchase && (
            <div className="space-y-3">
              {data!.cart.map((item) => (
                <CartProduct
                  key={item._id}
                  price={item.pricePerUnit}
                  quantity={item.quantity}
                  name={item.product.name}
                  image={item.product.photo[0]}
                />
              ))}
            </div>
          )}

          {directPurchase && (
            <CartProduct
              price={price?.price ?? 0}
              quantity={quantity}
              name={name}
              image={productImage}
            />
          )}
        </ScrollArea>

        <div>
          <div className="border-b-[1px] border-primary flex items-center justify-between pb-2 text-[14px]">
            <p>Subtotal</p>
            <p>${subtotal}</p>
          </div>
          <div className="border-b-[1px] border-primary flex items-center justify-between pb-2 text-[14px]">
            <p>Shipping</p>
            <p>${SHIPPING_COST}</p>
          </div>
          <div className="border-b-[1px] border-primary flex items-center justify-between pb-2 text-[14px]">
            <p>Total</p>
            <p>${(subtotal + SHIPPING_COST).toFixed(2)}</p>
          </div>
        </div>

        <Button
          className="w-full"
          type="submit"
          onClick={form.handleSubmit(onSubmit)}
          disabled={
            isDirectPurchasing || isNonDirectPurchasing || isPaymentPending
          }
        >
          {paymentMethod === "COD"
            ? "Place Order (COD)"
            : paymentMethod === "Points"
              ? "Pay With Points"
              : isDirectPurchasing || isNonDirectPurchasing || isPaymentPending
                ? "Processing..."
                : "Pay With Stripe"}
        </Button>
      </div>
    );
  }

  function onSubmit(values: CheckoutSchemaType) {
    if (directPurchase) {
      const payload = {
        billingInfo: {
          ...values,
        },
        paymentMethod: values.paymentMethod,
        productId: productId,
        unit: price?.unit,
        quantity,
        couponCode: "",
      } as OrderRequestForDirectPurchase;

      mutateDirectPurchase(payload);
    } else if (data?.cart.length !== 0) {
      const productIds = data?.cart.map((item) => item._id);
      const payload = {
        billingInfo: {
          ...values,
        },
        paymentMethod: values.paymentMethod,
        cartItems: productIds,
        couponCode: "",
      } as OrderRequestWithCartItems;

      mutateWithCardItems(payload);
    }
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] overflow-hidden p-0">
          <div className="flex items-center justify-between p-6 border-b">
            <DialogTitle className="text-xl font-semibold">
              Billing Information
            </DialogTitle>
          </div>

          <div className="p-6 overflow-y-auto">
            <div className="flex flex-col-reverse lg:flex-row items-start gap-8">
              <div className="flex-1 w-full">
                <CheckoutForm form={form} onSubmit={onSubmit} />
              </div>
              <div className="flex-1 w-full">{content}</div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={isStripeModalOpen} onOpenChange={setIsStripeModalOpen}>
        <DialogContent className="max-w-md w-[70vw] p-0 overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b">
            <DialogTitle className="text-lg font-semibold">
              Complete Payment
            </DialogTitle>
          </div>

          <div className="p-4">
            {stripeLoading ? (
              <div className="flex justify-center items-center h-40">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
              </div>
            ) : clientSecret && bookingId ? (
              <Elements
                stripe={stripePromise}
                options={{
                  clientSecret,
                  appearance: {
                    theme: "stripe",
                    labels: "floating",
                  },
                }}
              >
                <StripeCheckout bookingId={bookingId} />
              </Elements>
            ) : (
              <div className="text-center p-4">
                <p className="text-red-500 mb-4">
                  Unable to initialize payment. Please try again.
                </p>
                <Button
                  onClick={() => bookingId && payment(bookingId)}
                  className="w-full"
                  disabled={!bookingId || isPaymentPending}
                >
                  {isPaymentPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Retrying...
                    </>
                  ) : (
                    "Retry"
                  )}
                </Button>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AddPurchaseModal;
