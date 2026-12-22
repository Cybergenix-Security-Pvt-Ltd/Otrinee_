import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import { Link } from "react-router-dom";
import ProductArtwork from "./ProductArtwork.jsx";

export default function ProductModal({ product, onClose }) {
  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.section
            className="product-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ opacity: 0, y: 22, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.22 }}
          >
            <button className="modal-close icon-button" type="button" onClick={onClose} aria-label="Close product details">
              <X size={20} />
            </button>
            <div className="modal-art-wrap">
              <ProductArtwork product={product} large />
              <span className="modal-art-note">Illustrative artwork</span>
            </div>
            <div className="modal-content">
              <span className="eyebrow">{product.category} / Otrinee solutions</span>
              <h2 id="product-modal-title">{product.name}</h2>
              <p className="modal-description">{product.description}</p>
              <div className="modal-detail-grid">
                <div>
                  <h3>Features</h3>
                  <ul className="check-list">
                    {product.features.map((feature) => (
                      <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3>Applications</h3>
                  <ul className="dot-list">
                    {product.applications.map((application) => <li key={application}>{application}</li>)}
                  </ul>
                </div>
              </div>
              <div className="specification-note">
                <span>Specifications</span>
                <p>{product.specifications}</p>
              </div>
              <Link className="button button-primary modal-enquire" to={`/contact?product=${product.id}`} onClick={onClose}>
                Enquire now <ArrowUpRight size={17} />
              </Link>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
