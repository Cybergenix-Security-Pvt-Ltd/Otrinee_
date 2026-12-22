import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CircuitBoard,
  Factory,
  FileBadge,
  FlaskConical,
  Leaf,
  MapPin,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import { Link } from "react-router-dom";
import ContactForm from "../components/ContactForm.jsx";
import HomeUpdates from "../components/HomeUpdates.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { certifications } from "../data/certifications.js";
import { clienteleSectors, industries } from "../data/clients.js";
import { company } from "../data/company.js";
import { products } from "../data/products.js";
import { useState } from "react";
import ProductModal from "../components/ProductModal.jsx";

const sectorIcons = {
  health: ShieldCheck,
  transit: ArrowRight,
  industry: Factory,
  shield: ShieldCheck,
  building: Building2,
  leaf: Leaf,
  briefcase: CircuitBoard,
  network: Sparkles,
};

const footprintIcons = {
  research: FlaskConical,
  manufacturing: Factory,
  offices: Building2,
  service: MapPin,
  coverage: MapPin,
};

const motionIn = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const featuredProducts = products.filter((product) => product.featured);

  return (
    <>
      <section className="hero-section">
        <div className="hero-glow" aria-hidden="true" />
        <div className="container hero-layout">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={motionIn}>
            <span className="hero-kicker"><span className="status-dot" /> Indigenous engineering <i /> Make in India</span>
            <h1>Engineering ideas.<br /><em>Building solutions.</em></h1>
            <p>Indigenous electronics, medical systems, environmental technologies and specialized industrial components — designed and engineered for real-world performance.</p>
            <div className="hero-actions">
              <Link to="/products" className="button button-teal">Explore our solutions <ArrowUpRight size={17} /></Link>
              <Link to="/about" className="button button-quiet">Discover Otrinee <ArrowRight size={17} /></Link>
            </div>
            <div className="hero-proof"><span className="proof-line" /><span>{company.tagline}</span></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
            <div className="hero-visual-top"><span>ENGINEERED FOR WHAT’S NEXT</span><span>01 — 04</span></div>
            <div className="hero-orbit hero-orbit-a" />
            <div className="hero-orbit hero-orbit-b" />
            <div className="hero-visual-core">
              <div className="core-ring"><div className="core-chip"><CircuitBoard size={66} strokeWidth={1} /><span>O</span></div></div>
              <span className="core-label">INDIGENOUS<br />ENGINEERING</span>
            </div>
            <div className="float-card float-card-one"><span className="float-icon"><FlaskConical size={18} /></span><span>Research & development<small>2 dedicated laboratories</small></span></div>
            <div className="float-card float-card-two"><span className="float-icon"><Factory size={18} /></span><span>Made in India<small>2 owned manufacturing facilities</small></span></div>
            <div className="hero-visual-bottom"><span>PRECISION / PURPOSE / PERFORMANCE</span><span>OTRINEE®</span></div>
          </motion.div>
        </div>
        <a href="#company" className="hero-scroll"><ArrowDown size={16} /> Scroll to explore</a>
        <div className="hero-edge-label">01 / OTRINEE®</div>
      </section>

      <section className="stats-strip">
        <div className="container stats-grid">
          <div><strong>{company.established}</strong><span>Established</span></div>
          <div><strong>49</strong><span>Patents & IPRs</span></div>
          <div><strong>12</strong><span>Solution categories</span></div>
          <div><strong>95+</strong><span>Media & broadcast features</span></div>
          <div><strong>India</strong><span>Indigenous engineering</span></div>
        </div>
      </section>

      <section className="section section-intro" id="company">
        <div className="container intro-layout">
          <div className="intro-visual">
            <div className="intro-art">
              <div className="intro-art-corner">EST. / 2015</div>
              <div className="intro-art-emblem"><span>O</span><i /></div>
              <span className="intro-art-caption">ENGINEERED<br />IN INDIA</span>
              <div className="intro-art-base">OTRINEE® <span>01 / INDIGENOUS INNOVATION</span></div>
            </div>
            <div className="intro-side-note">MADE FOR REAL-WORLD PERFORMANCE</div>
          </div>
          <div className="intro-copy">
            <span className="eyebrow">About Otrinee®</span>
            <h2>Research-led innovation.<br /><em>Made for real-world performance.</em></h2>
            <p>{company.introduction}</p>
            <p>{company.approach}</p>
            <div className="capability-tags">
              {company.capabilities.slice(0, 4).map((capability) => <span key={capability}><i />{capability}</span>)}
            </div>
            <Link to="/about" className="text-link">Get to know Otrinee <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>

      <section className="section section-products">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="Our capabilities" title="Products & solutions" description="Integrated technologies and tailored engineering across electronics, healthcare, environmental management and infrastructure." />
            <Link className="button button-outline" to="/products">View all products <ArrowUpRight size={17} /></Link>
          </div>
          <ProductGrid products={featuredProducts} onSelect={setSelectedProduct} />
          <div className="product-count-note"><span>01—06</span> A focused selection from 12 solution categories <Link to="/products">Explore the catalogue <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <section className="section section-industries">
        <div className="container">
          <SectionHeading eyebrow="Where we work" title="Solutions across critical sectors" description="From healthcare environments to public infrastructure and industrial operations, we develop technologies around sector-specific requirements." />
          <div className="industries-grid">
            {industries.map((industry, index) => {
              const Icon = sectorIcons[industry.icon] || Sparkles;
              return <article className="industry-card" key={industry.title}>
                <span className="industry-number">0{index + 1}</span><Icon className="industry-icon" size={22} strokeWidth={1.6} />
                <h3>{industry.title}</h3><p>{industry.description}</p>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="section section-rd">
        <div className="container rd-layout">
          <div className="rd-copy">
            <span className="eyebrow eyebrow-light">Research & development</span>
            <h2>Engineering with curiosity.<br /><em>Building with purpose.</em></h2>
            <p>Two dedicated laboratories support testing, prototyping and development across Otrinee’s indigenous electronics, medical systems, environmental solutions and specialized industrial components.</p>
            <p>From early requirements through customization and manufacturing, the focus remains on solutions designed around real operational needs.</p>
            <Link to="/about" className="button button-outline-light">Explore our capabilities <ArrowUpRight size={17} /></Link>
          </div>
          <div className="rd-stats">
            <div className="rd-stat-main"><div className="rd-stat-icon"><FileBadge size={24} /></div><strong>49</strong><span>Patents & intellectual property rights</span><small>Company-reported portfolio</small></div>
            <div className="rd-stat-side"><div><span className="rd-mini-icon"><FlaskConical size={18} /></span><strong>02 laboratories</strong><span>Research, testing & prototyping</span></div><div><span className="rd-mini-icon"><Factory size={18} /></span><strong>02 facilities</strong><span>Owned manufacturing facilities</span></div></div>
          </div>
        </div>
      </section>

      <section className="section section-footprint">
        <div className="container">
          <SectionHeading eyebrow="The Otrinee advantage" title="From first sketch to the last mile." description="A connected ecosystem for research, manufacturing, engineering and nationwide customer support." />
          <div className="footprint-grid">
            {company.operatingFootprint.map((item) => {
              const Icon = footprintIcons[item.icon] || MapPin;
              return <article className="footprint-card" key={item.label}>
                <Icon size={20} strokeWidth={1.6} />
                <strong>{item.value}</strong>
                <span>{item.label}</span>
                <small>{item.detail}</small>
              </article>;
            })}
          </div>
          <p className="footprint-note">{company.footprintSourceNote}</p>
        </div>
      </section>

      <section className="section section-credentials">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="Built on trust" title="Recognition & credentials" description="Credentials listed on Otrinee’s existing company website. Confirm current certificate copies, scope and validity directly with the company." />
            <div className="credential-proof"><Award size={20} /><span>DPIIT recognized<br /><small>MSME registered</small></span></div>
          </div>
          <div className="credentials-grid">
            {certifications.map((item, index) => <article className="credential-card" key={item.name}>
              <span className="credential-index">0{index + 1} / CREDENTIAL</span><span className="credential-mark">{item.name === "DPIIT" ? <Award size={22} /> : item.name === "MSME" ? <Building2 size={22} /> : <ShieldCheck size={22} />}</span>
              <h3>{item.name}</h3><p>{item.label}</p>
            </article>)}
          </div>
          <div className="recognition-band"><span><Sparkles size={18} />A journey shaped by innovation</span><p>Otrinee’s work in indigenous research and engineering has been featured across <strong>95+ media and broadcast platforms.</strong></p><Link to="/whats-new" className="text-link">Explore company updates <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="section section-clientele">
        <div className="container clientele-layout">
          <div><SectionHeading eyebrow="Partnerships" title="Built around the people we serve" description="Otrinee works with organizations across public, private and institutional sectors on product requirements and custom engineering." /><p className="client-note">Sector names describe areas of engagement; client logos and named references are not displayed without verified details and permission.</p></div>
          <div className="client-sector-list">{clienteleSectors.map((sector, index) => <span key={sector}><i>{String(index + 1).padStart(2, "0")}</i>{sector}<ArrowUpRight size={15} /></span>)}</div>
        </div>
      </section>

      <section className="section section-awards">
        <div className="container awards-layout">
          <div className="awards-seal"><Award size={35} strokeWidth={1.25} /><span>RECOGNITION<br />IN INNOVATION</span><i>OTRINEE®</i></div>
          <div><SectionHeading eyebrow="Awards & media" title="Innovation that gets noticed" description="Otrinee’s existing website reports 95+ media features. Verified award titles and individual press links were not provided, so none are attributed here." /><Link to="/whats-new" className="text-link">View updates & recognition <ArrowUpRight size={16} /></Link></div>
          <div className="awards-numbers"><strong>95<span>+</span></strong><small>Media & broadcast features</small><span className="awards-divider" /><strong>49</strong><small>Patents & IPRs</small></div>
        </div>
      </section>

      <section className="section section-updates">
        <div className="container">
          <div className="section-heading-row">
            <SectionHeading eyebrow="From Otrinee" title="Ideas, milestones & updates" description="Explore company milestones and product areas, with dates and claims limited to information available in the company profile." />
            <Link className="button button-outline" to="/whats-new">All updates <ArrowUpRight size={17} /></Link>
          </div>
          <HomeUpdates />
        </div>
      </section>

      <section className="section section-contact">
        <div className="container"><ContactForm /></div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </>
  );
}
