import { ArrowUpRight, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../data/company.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main container">
        <div className="footer-brand-block">
          <Link to="/" className="footer-brand"><img src="/logo/otrinee-logo.jpg" alt="" /><span>OTRINEE®</span></Link>
          <p>{company.tagline}<br />Proudly made in India.</p>
          <a className="footer-mail" href={`mailto:${company.email}`}><Mail size={16} />{company.email}</a>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/about">About Otrinee</Link>
          <Link to="/products">Products & solutions</Link>
          <Link to="/whats-new">What’s new</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className="footer-column footer-focus">
          <h3>Our focus</h3>
          <p>Electronics manufacturing</p>
          <p>Research & development</p>
          <p>Environmental technologies</p>
          <p>Custom engineering</p>
        </div>
        <Link className="footer-contact-link" to="/contact">Have a project in mind?<span>Let’s talk <ArrowUpRight size={17} /></span></Link>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} Otrinee®. All rights reserved.</span>
          <span>Engineered in India <i>·</i> Since {company.established}</span>
        </div>
      </div>
    </footer>
  );
}
