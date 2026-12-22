import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import ProductModal from "../components/ProductModal.jsx";
import { products, productCategories } from "../data/products.js";

export default function Products() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const searchable = `${product.name} ${product.category} ${product.description} ${product.applications.join(" ")}`.toLowerCase();
      return matchesCategory && (!searchTerm || searchable.includes(searchTerm));
    });
  }, [category, query]);

  return (
    <>
      <PageIntro eyebrow="Product catalogue" title={<>Engineered solutions.<br /><em>Built around your needs.</em></>} description="Explore 12 product areas across air, water, electronics, medical and mobility." crumb="Products" action />
      <section className="section catalogue-section">
        <div className="container">
          <div className="catalogue-toolbar">
            <div className="catalogue-results"><span><SlidersHorizontal size={17} /></span><div><strong>{filteredProducts.length} solutions</strong><small>Browse our product categories</small></div></div>
            <label className="search-field"><Search size={18} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products or applications" aria-label="Search products or applications" />{query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search"><X size={16} /></button>}</label>
          </div>
          <div className="category-filters" aria-label="Filter products by category">
            {productCategories.map((item) => <button key={item} type="button" className={category === item ? "filter-chip filter-chip-active" : "filter-chip"} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
          <div className="catalogue-divider"><span>OTRINEE® SOLUTIONS</span><span>{String(filteredProducts.length).padStart(2, "0")} / {String(products.length).padStart(2, "0")}</span></div>
          <ProductGrid products={filteredProducts} onSelect={setSelectedProduct} emptyMessage="No solutions match those filters. Try another category or search term." />
          <p className="catalogue-disclaimer">Illustrative artwork is used where product photography was not supplied. Technical specifications vary by configuration and are shared on request.</p>
        </div>
      </section>
      <section className="cta-band"><div className="container cta-band-inner"><div><span className="eyebrow eyebrow-light">A specific requirement?</span><h2>Let’s engineer a solution around it.</h2></div><Link className="button button-white" to="/contact">Discuss your project <span>↗</span></Link></div></section>
      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
