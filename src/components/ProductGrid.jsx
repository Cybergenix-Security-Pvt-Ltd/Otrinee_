import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, onSelect, emptyMessage }) {
  if (!products.length) {
    return <p className="empty-state">{emptyMessage || "No products match your search."}</p>;
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onSelect={onSelect} />
      ))}
    </div>
  );
}
