import type { PlaceHolderImages } from './placeholder-images';

export type UserRole = 'revendedor' | 'atacadista';

export type User = {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  city: string;
};

export type Promotion = {
  id: string;
  atacadistaId: string;
  atacadistaName: string;
  title: string;
  description: string;
  productImage: string;
  imageHint: string;
  price: number;
  category: string;
  city: string;
  validity: Date;
};

export type ShoppingListItem = {
  promotion: Promotion;
  quantity: number;
};

export type ShoppingList = {
  id: string;
  revendedorId: string;
  name: string;
  items: ShoppingListItem[];
  createdAt: Date;
};
