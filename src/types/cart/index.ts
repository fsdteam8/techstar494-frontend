export interface CartResponse {
  success: boolean;
  message: string;
  cart: CartItem[];
}

export interface CartItem {
  _id: string;
  userId: User;
  product: Product;
  quantity: number;
  unit: string;
  pricePerUnit: number;
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
}

export interface User {
  _id: string;
  firstName: string | null;
  lastName: string | null;
  email: string;
}

export interface Product {
  _id: string;
  name: string;
  photo: string[];
  id: string;
}
