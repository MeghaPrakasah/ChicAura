import ProductCard from "./ProductCard";
import products from "../data/products";

export default function ProductGrid({ category }) {
  const filteredProducts = category
    ? products.filter((p) => p.category === category.toLowerCase())
    : products;

  return (
    <div className="container mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 py-6">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
