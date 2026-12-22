import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function PageIntro({ eyebrow, title, description, crumb, action = false }) {
  return (
    <section className="page-intro">
      <div className="container page-intro-inner">
        <div>
          <div className="breadcrumb"><Link to="/">Home</Link><span>/</span>{crumb || title}</div>
          <span className="eyebrow eyebrow-light">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        {action && <Link className="button button-outline-light" to="/contact">Talk to our team <ArrowUpRight size={17} /></Link>}
      </div>
      <div className="page-intro-decoration" aria-hidden="true"><span>OTRINEE</span><i /></div>
    </section>
  );
}
