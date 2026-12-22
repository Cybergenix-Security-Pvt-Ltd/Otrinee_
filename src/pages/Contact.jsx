import { MapPin, MessageSquareText } from "lucide-react";
import ContactForm from "../components/ContactForm.jsx";
import PageIntro from "../components/PageIntro.jsx";
import { company } from "../data/company.js";

export default function Contact() {
  return (
    <>
      <PageIntro eyebrow="Start a conversation" title={<>Let’s build something<br /><em>that works for you.</em></>} description="Share your product requirement, project brief or partnership enquiry with the Otrinee team." crumb="Contact" />
      <section className="section contact-page-section">
        <div className="container">
          <div className="contact-page-details">
            <div><span className="detail-icon"><MessageSquareText size={20} /></span><span><small>General enquiries</small><a href={`mailto:${company.email}`}>{company.email}</a></span></div>
            <div><span className="detail-icon"><MapPin size={20} /></span><span><small>Company focus</small>Indigenous engineering · India</span></div>
          </div>
          <ContactForm />
          <p className="contact-page-note">This form prepares an email draft in your email application. It does not submit or store your information on this website.</p>
        </div>
      </section>
    </>
  );
}
