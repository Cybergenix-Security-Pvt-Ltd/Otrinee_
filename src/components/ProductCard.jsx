import { ArrowUpRight } from "lucide-react";
import ProductArtwork from "./ProductArtwork.jsx";

export default function ProductCard({ product, onSelect }) {
  return (
    <button className="product-card" type="button" onClick={() => onSelect(product)}>
      <ProductArtwork product={product} />
      <span className="product-card-copy">
        <span className="product-card-category">{product.category}</span>
        <span className="product-card-title">{product.name}</span>
        <span className="product-card-description">{product.tagline || product.description}</span>
        <span className="product-card-action">
          Explore product <ArrowUpRight size={17} aria-hidden="true" />
        </span>
      </span>
    </button>
  );
}
