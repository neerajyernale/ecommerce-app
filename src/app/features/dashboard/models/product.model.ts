export interface Product {
  _id: string;
  product_name: string;
  brand?: string;
  retail_price?: number;
  discounted_price?: number;
  image?: string[];
  description?: string;
  product_category_tree?: string[] | string;
  product_rating?: string;
  overall_rating?: string;
}

export interface ProductsRes {
  count: number;
  product: Product[];
}
