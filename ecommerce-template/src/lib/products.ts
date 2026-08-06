export type Product = {
  id: number;
  name: string;
  category: "men" | "women" | "kids";
  price: number;
  originalPrice: number;
  rating: number;
  image: string;
  isNew?: boolean;
  description: string;
};

const descriptions = {
  women:
    "A polished wardrobe staple with an easy silhouette, comfortable finish, and versatile styling for day or evening.",
  men: "A dependable everyday layer designed for comfort, clean styling, and an effortless modern fit.",
  kids: "A comfortable, playful pick made for movement, easy layering, and all-day wear.",
};

const productSeed: Array<Omit<Product, "image" | "description">> = [
  { id: 1, name: "Long sleeve Jacket", category: "women", originalPrice: 200, price: 150, rating: 4, isNew: true },
  { id: 2, name: "Jacket with wollen hat", category: "women", originalPrice: 70, price: 65, rating: 5, isNew: true },
  { id: 3, name: "Compact fashion t-shirt", category: "women", originalPrice: 70, price: 55.99, rating: 4, isNew: true },
  { id: 4, name: "Blue jins", category: "women", originalPrice: 70, price: 50, rating: 5, isNew: true },
  { id: 5, name: "Skirts with full setup", category: "women", originalPrice: 800, price: 695, rating: 5 },
  { id: 6, name: "Yellow Hoody", category: "men", originalPrice: 200, price: 180, rating: 5 },
  { id: 7, name: "Black t-shirt for women", category: "women", originalPrice: 60, price: 20, rating: 2 },
  { id: 8, name: "Gouwn with Red velvet", category: "women", originalPrice: 500, price: 350, rating: 3 },
  { id: 9, name: "Pink beauty", category: "women", originalPrice: 150, price: 100, rating: 4 },
  { id: 10, name: "Jean's stylish Jacket", category: "men", originalPrice: 250, price: 245, rating: 4 },
  { id: 11, name: "Round neck t-shirt", category: "women", originalPrice: 1000, price: 800, rating: 5 },
  { id: 12, name: "Black Jacket", category: "men", originalPrice: 200, price: 140, rating: 4 },
  { id: 13, name: "Black top with jeans", category: "women", originalPrice: 130, price: 120, rating: 4 },
  { id: 14, name: "Kids choice", category: "kids", originalPrice: 80, price: 50, rating: 5 },
  { id: 15, name: "Stylish jeans in lightblue", category: "men", originalPrice: 120, price: 100, rating: 4 },
  { id: 16, name: "Unknown horizon", category: "women", originalPrice: 400, price: 350, rating: 4 },
  { id: 17, name: "Light tops", category: "women", originalPrice: 140, price: 120, rating: 3 },
  { id: 18, name: "Khakhi jeans", category: "women", originalPrice: 250, price: 190, rating: 4 },
  { id: 19, name: "Black full sleeve", category: "women", originalPrice: 180, price: 170, rating: 3 },
  { id: 20, name: "Formal for Men", category: "men", originalPrice: 500, price: 490, rating: 5 },
];

export const products: Product[] = productSeed.map((product) => ({
  ...product,
  image: `/store/product-${product.id}.webp`,
  description: descriptions[product.category],
}));

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export const discountFor = (product: Product) =>
  Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
