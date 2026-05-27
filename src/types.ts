export interface Category {
  id: string;
  name: string;
  iconName: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price?: string;
  imageUrl: string;
  isBestseller?: boolean;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  description: string;
}
