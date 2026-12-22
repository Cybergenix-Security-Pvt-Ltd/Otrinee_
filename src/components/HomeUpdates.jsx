import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { updates } from "../data/whatsNew.js";
import UpdateArtwork from "./UpdateArtwork.jsx";

export default function HomeUpdates() {
  return (
    <div className="updates-grid">
      {updates.slice(0, 3).map((update) => (
        <article className="update-card" key={update.id}>
          <UpdateArtwork update={update} compact />
          <div className="update-card-copy">
            <div className="update-meta"><span>{update.category}</span><span>{update.date}</span></div>
            <h3>{update.title}</h3>
            <p>{update.summary}</p>
            <Link to="/whats-new" className="text-link">Read more <ArrowUpRight size={16} /></Link>
          </div>
        </article>
      ))}
    </div>
  );
}
