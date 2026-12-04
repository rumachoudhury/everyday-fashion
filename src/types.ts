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
