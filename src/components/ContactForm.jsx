import { useState } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { company } from "../data/company.js";
import { products } from "../data/products.js";

const enquiryTypes = ["Product enquiry", "Custom engineering", "Partnership / procurement", "Media", "Other"];

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const [notice, setNotice] = useState("");
  const productId = searchParams.get("product");
  const initialProduct = products.find((product) => product.id === productId)?.id || "";

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const product = products.find((item) => item.id === data.get("product"));
    const subject = `Website enquiry: ${data.get("enquiryType")}`;
    const body = [
      `Full name: ${data.get("name")}`,
      `Organization: ${data.get("organization")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Enquiry type: ${data.get("enquiryType")}`,
      `Product: ${product?.name || "Not specified"}`,
      "",
      "Message:",
      data.get("message"),
    ].join("\n");
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNotice("Your email app should open with a draft. The enquiry has not been sent until you send that email.");
  }

  return (
    <div className="contact-layout">
      <aside className="contact-aside">
        <span className="eyebrow eyebrow-light">Let’s collaborate</span>
        <h2>Custom engineering starts with a conversation.</h2>
        <p>Share your requirement, specification or project brief. Our team can connect to discuss a suitable solution.</p>
        <a className="contact-detail" href={`mailto:${company.email}`}><span className="contact-detail-icon"><Mail size={18} /></span><span><small>Email</small>{company.email}</span></a>
        <div className="contact-detail"><span className="contact-detail-icon"><Phone size={18} /></span><span><small>Phone</small>Share your preferred callback details in the enquiry form</span></div>
        <div className="contact-assurance">
          <span className="assurance-mark">01</span>
          <p>Product enquiries, customized development and institutional partnerships are welcome.</p>
        </div>
      </aside>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-heading">
          <span className="eyebrow">Project / product enquiry</span>
          <h3>Tell us about your requirement</h3>
        </div>
        <div className="form-grid">
          <label>Full name <span>*</span><input name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label>Organization <span>*</span><input name="organization" autoComplete="organization" placeholder="Company or institution" required /></label>
          <label>Email <span>*</span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
          <label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" /></label>
          <label>Enquiry type <span>*</span>
            <select name="enquiryType" defaultValue={enquiryTypes[0]} required>
              {enquiryTypes.map((type) => <option key={type}>{type}</option>)}
            </select>
          </label>
          <label>Product or solution
            <select name="product" defaultValue={initialProduct}>
              <option value="">Select a product (optional)</option>
              {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
            </select>
          </label>
          <label className="form-full">Message <span>*</span><textarea name="message" rows="5" placeholder="Describe your application, requirements or project..." required minLength="10" /></label>
        </div>
        <div className="form-footer">
          <button className="button button-primary" type="submit">Prepare email enquiry <ArrowUpRight size={17} /></button>
          <span>Your email app will open; please review and send the draft.</span>
        </div>
        {notice && <p className="form-notice" role="status">{notice}</p>}
      </form>
    </div>
  );
}
