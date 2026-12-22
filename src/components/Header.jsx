import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const navigation = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "What’s new", to: "/whats-new" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner container">
        <Link to="/" className="brand" aria-label="Otrinee home" onClick={closeMenu}>
          <span className="brand-logo-frame"><img src="/logo/otrinee-logo.jpg" alt="" /></span>
          <span className="brand-wordmark">OTRINEE<sup>®</sup><small>INDIGENOUS ENGINEERING</small></span>
        </Link>
        <button className="menu-toggle icon-button" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={`main-nav${menuOpen ? " nav-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} onClick={closeMenu} className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}>
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="button button-header" onClick={closeMenu}>Enquire now <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  );
}
