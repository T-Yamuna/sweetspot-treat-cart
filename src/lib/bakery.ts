import truffle from "@/assets/truffle.webp.asset.json";
import cupcakes from "@/assets/cupcakes.webp.asset.json";
import brownies from "@/assets/brownies.webp.asset.json";
import cookies from "@/assets/cookies.webp.asset.json";

export const products = [
  { id: "truffle", name: "Chocolate Truffle Cake", category: "Cakes", price: 650, description: "Rich chocolate cake layered with smooth chocolate ganache.", image: truffle.url },
  { id: "cupcakes", name: "Vanilla Cupcakes", category: "Cupcakes", price: 250, description: "Soft and fluffy vanilla cupcakes with creamy frosting.", image: cupcakes.url },
  { id: "brownies", name: "Fudgy Brownies", category: "Brownies", price: 180, description: "Deliciously rich and gooey chocolate brownies.", image: brownies.url },
  { id: "cookies", name: "Choco Chip Cookies", category: "Cookies", price: 150, description: "Freshly baked crispy cookies loaded with chocolate chips.", image: cookies.url },
];
export function filterProducts(query: string, category: string) {
  const normalized = query.trim().toLowerCase();
  return products.filter((product) => (category === "All" || !["Cakes", "Cupcakes", "Brownies", "Cookies"].includes(category) || product.category === category) && `${product.name} ${product.description}`.toLowerCase().includes(normalized));
}
export function changeQuantity(cart: Record<string, number>, id: string, amount: number) {
  if (!products.some((product) => product.id === id)) return cart;
  return { ...cart, [id]: Math.max(0, (cart[id] ?? 0) + amount) };
}
export function cartCount(cart: Record<string, number>) { return products.reduce((sum, product) => sum + (cart[product.id] ?? 0), 0); }
export function cartTotal(cart: Record<string, number>) { return products.reduce((sum, product) => sum + product.price * (cart[product.id] ?? 0), 0); }