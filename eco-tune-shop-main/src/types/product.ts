export interface Product {
  id: string;
  categoria: string;
  nombre: string;
  marca: string;
  precio: number;
  rating: number;
  stock: number;
  imagen: string;
  descripcion: string;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
