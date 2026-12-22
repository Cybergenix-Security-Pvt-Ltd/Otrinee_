import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import UpdateArtwork from "../components/UpdateArtwork.jsx";
import { updates } from "../data/whatsNew.js";

export default function WhatsNew() {
  const [expanded, setExpanded] = useState(null);

  return (
    <>
      <PageIntro eyebrow="From Otrinee" title={<>What’s new.<br /><em>What’s being built.</em></>} description="Company milestones, product categories and innovation highlights, grounded in information shared by Otrinee." crumb="What’s new" action />
      <section className="section whats-new-section">
        <div className="container">
          <div className="updates-intro-row"><div><span className="eyebrow">Company updates</span><h2>Milestones and more.</h2></div><p>We share verified company information here. Specific event announcements, product launch dates and individual press articles will be added when confirmed materials are available.</p></div>
          <div className="whats-new-grid">
            {updates.map((update, index) => {
              const isExpanded = expanded === update.id;
              return <article className={`news-card${index === 0 ? " news-card-featured" : ""}`} key={update.id}>
                <UpdateArtwork update={update} />
                <div className="news-card-content">
                  <div className="update-meta"><span>{update.category}</span><span>{update.date}</span></div>
                  <h3>{update.title}</h3>
                  <p>{update.summary}</p>
                  {isExpanded && <p className="news-details">{update.details}</p>}
                  <button className="text-link news-read-more" type="button" aria-expanded={isExpanded} onClick={() => setExpanded(isExpanded ? null : update.id)}>
                    {isExpanded ? "Show less" : "Read more"} <ArrowUpRight size={16} />
                  </button>
                </div>
              </article>;
            })}
          </div>
        </div>
      </section>
      <section className="section announcement-section"><div className="container announcement-inner"><div className="announcement-icon"><Check size={22} /></div><div><span className="eyebrow">Verified information</span><h2>Accuracy before announcement.</h2><p>No product launch dates, exhibition appearances or press article titles have been invented. Contact us for the latest company information and product details.</p></div><Link className="button button-outline" to="/contact">Contact Otrinee <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}
