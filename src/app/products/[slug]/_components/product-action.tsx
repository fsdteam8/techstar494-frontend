const AddPurchaseModal = dynamic(
  () => import("@/components/shared/modals/purchase/add-purchase-modal"),
  {
    ssr: false,
  }
);
import { Button } from "@/components/ui/button";
import useCartStore from "@/zustand/cart";
import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

interface Props {
  token?: string;
}

interface APiProps {
  success: boolean;
  message: string;
  data: { length: number };
}

const ProductAction = ({ token }: Props) => {
  const [open, seteOpen] = useState(false);
  const { price, quantity, productId, setCartQuantity } = useCartStore();
  const router = useRouter();

  const { mutate, isPending } = useMutation<APiProps>({
    mutationKey: ["add-to-card"],
    mutationFn: () =>
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/v1/cart/addToCart`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId,
          unit: price?.unit,
          quantity: quantity,
          pricePerUnit: price?.price,
        }),
      }).then((res) => res.json()),
    onError: (error) => {
      toast.error(error.message);
      return;
    },
    onSuccess: (data) => {
      if (!data.success) {
        toast.error(data.message);
        return;
      }

      toast.success(data.message);
      setCartQuantity(data.data.length);
      router.refresh();
    },
  });

  const onAddToCard = () => {
    if (!token) {
      router.push("/login");
      return;
    }

    mutate();
  };

  const onPurchaseButtonClicked = () => {
    if (!token) {
      router.push("/login");
      return;
    }
    seteOpen((p) => !p);
  };

  return (
    <>
      <div className="flex items-center gap-5">
        <Button className="flex-1" onClick={onPurchaseButtonClicked}>
          Purchase
        </Button>

        <Button variant="outline" onClick={onAddToCard} disabled={isPending}>
          Add to Cart {isPending && <Loader2 className="animate-spin ml-2" />}
        </Button>
      </div>
      {token && (
        <AddPurchaseModal
          open={open}
          onOpenChange={seteOpen}
          token={token}
          directPurchase
        />
      )}
    </>
  );
};

export default ProductAction;
