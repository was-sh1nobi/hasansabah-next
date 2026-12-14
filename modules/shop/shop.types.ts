export type ShopProduct = {
  id: string;
  name: string;
  weightLabel: string;
  weight: string;
  category: string;
  region: string;
  premium?: boolean;
  inStock?: boolean;
  image?: string;
  price?: number;
};
