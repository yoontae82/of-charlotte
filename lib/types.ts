export type CategorySlug =
  | "necklace"
  | "ring"
  | "earring"
  | "bracelet"
  | "wedding"
  | "men";

export interface Category {
  slug: CategorySlug;
  name: string;
  englishName: string;
  description: string;
  tone: [string, string];
}

export interface ProductOption {
  name: string;
  choices: string[];
}

export interface Product {
  slug: string;
  name: string;
  englishName: string;
  category: CategorySlug;
  price: number;
  material: string;
  description: string;
  detail: string;
  tone: [string, string];
  isNew?: boolean;
  isSignature?: boolean;
  options?: ProductOption[];
}
