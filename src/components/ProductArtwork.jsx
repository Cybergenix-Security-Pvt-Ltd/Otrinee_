import {
  Activity,
  AirVent,
  CircuitBoard,
  Droplets,
  Fan,
  Filter,
  FlaskConical,
  Gauge,
  Leaf,
  Radio,
  ShieldCheck,
  Sparkles,
  Wind,
  Zap,
} from "lucide-react";

const artworkIcons = {
  power: Zap,
  filter: Filter,
  air: Wind,
  purifier: Fan,
  ion: Activity,
  ozone: FlaskConical,
  scent: Sparkles,
  oxygen: AirVent,
  water: Droplets,
  automation: CircuitBoard,
  transit: Radio,
  odor: Gauge,
};

export default function ProductArtwork({ product, large = false }) {
  const Icon = artworkIcons[product.icon] || ShieldCheck;

  return (
    <div
      className={`product-artwork artwork-${product.color}${large ? " product-artwork-large" : ""}`}
      aria-label={`${product.name} illustrative artwork`}
      role="img"
    >
      <span className="artwork-orbit artwork-orbit-one" />
      <span className="artwork-orbit artwork-orbit-two" />
      <span className="artwork-grid" />
      <span className="artwork-icon">
        <Icon aria-hidden="true" strokeWidth={1.35} />
      </span>
      <span className="artwork-stamp">OTRINEE / ENGINEERED IN INDIA</span>
      <span className="artwork-index">{product.category.toUpperCase()}</span>
    </div>
  );
}
