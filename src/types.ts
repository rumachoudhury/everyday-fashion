export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string | null;
  color: string;
};

export type ProductReview = {
  id: string;
  productId: number;
  name: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
};

export type AccountUser = {
  id: string;
  email: string;
};

export type ShoppingSession = {
  user: AccountUser | null;
  cart: number[];
  wishlist: number[];
};

export type StoredOrder = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  total: number;
  status: string;
  createdAt: string;
  items: Array<{
    productId: number;
    productName: string;
    unitPrice: number;
    quantity: number;
  }>;
};
