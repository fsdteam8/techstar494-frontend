import { create } from "zustand";

interface Price {
  unit: string;
  quantity: number;
  price: number;
}

interface QuantityState {
  quantity: number;
  setQuantity: (value: number) => void;
  cartQuantity: number;
  setCartQuantity: (value: number) => void;
  price?: Price; // Optional price property
  setPrice?: (value: Price) => void; // Optional setter for price
  productId: string;
  setProductId: (value: string) => void;
  name: string;
  setName: (value: string) => void;
  productImage: string;
  setProductImage: (value: string) => void;
}

const useCartStore = create<QuantityState>((set) => ({
  quantity: 1, // Initial quantity
  setQuantity: (value: number) => set({ quantity: value }),
  cartQuantity: 0,
  setCartQuantity: (value: number) => set({ cartQuantity: value }),
  price: undefined, // Initial price is undefined
  setPrice: (value: Price) => set({ price: value }),
  productId: "",
  setProductId: (productId: string) => set({ productId }),
  name: "",
  setName: (value: string) => set({ name: value }),
  productImage: "",
  setProductImage: (value: string) => set({ productImage: value }),
}));

export default useCartStore;
