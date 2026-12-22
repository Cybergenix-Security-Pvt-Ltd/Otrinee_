import {
  ArrowUpRight,
  CircuitBoard,
  Factory,
  FlaskConical,
  Lightbulb,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import PageIntro from "../components/PageIntro.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import { certifications } from "../data/certifications.js";
import { company } from "../data/company.js";

const journey = [
  { year: "2015", title: "Otrinee established", description: "The company’s journey in indigenous engineering and electronics began." },
  { year: "Today", title: "A broad engineering portfolio", description: "Products and solutions span electronics, medical systems, environmental technologies and specialized industrial components." },
  { year: "49 patents & IPRs", title: "A growing innovation portfolio", description: "The company reports 49 patents and intellectual property rights." },
];

const pillars = [
  { title: "Research & development", icon: FlaskConical, text: "Two dedicated laboratories support testing, prototyping and the development of practical technology." },
  { title: "Electronics manufacturing", icon: Factory, text: "Two owned manufacturing facilities support quality, precision and dependable production." },
  { title: "Engineering & integration", icon: CircuitBoard, text: "Three corporate offices bring multidisciplinary engineering together, from bespoke electronics to complete systems." },
];

export default function About() {
  return (
    <>
      <PageIntro eyebrow="About Otrinee®" title={<>Indigenous thinking.<br /><em>Purposeful engineering.</em></>} description="An Indian engineering company focused on electronics, medical systems, environmental technologies and specialized industrial solutions." crumb="About" action />
      <section className="section about-story">
        <div className="container about-story-layout">
          <div className="about-story-mark"><span>O</span><small>ESTABLISHED<br />IN {company.established}</small><i>INDIA</i></div>
          <div className="about-story-copy"><span className="eyebrow">Our company</span><h2>{company.tagline}</h2><p>{company.introduction}</p><p>{company.approach}</p><div className="about-badges"><span><Lightbulb size={17} />{company.recognition}</span><span><ShieldCheck size={17} />{company.registration}</span><span><MapPin size={17} />{company.registrationDetails}</span></div></div>
        </div>
      </section>
      <section className="section about-journey">
        <div className="container">
          <SectionHeading eyebrow="Our journey" title="Built over time. Grounded in innovation." description="A concise company timeline based on the verified milestones supplied for this project." />
          <div className="journey-list">{journey.map((item, index) => <article className="journey-item" key={item.year}><span className="journey-index">0{index + 1}</span><span className="journey-year">{item.year}</span><div><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div>
        </div>
      </section>
      <section className="section about-pillars">
        <div className="container">
          <SectionHeading eyebrow="What we do" title="Capability with a practical purpose" description="Our approach brings research, engineering and manufacturing together around real-world needs." />
          <div className="pillars-grid">{pillars.map(({ title, icon: Icon, text }, index) => <article className="pillar-card" key={title}><span className="pillar-index">0{index + 1} / CAPABILITY</span><Icon size={28} strokeWidth={1.4} /><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </section>
      <section className="section about-footprint">
        <div className="container">
          <SectionHeading eyebrow="Connected footprint" title="Service that reaches further." description="The existing company profile describes an India-wide service network and an integrated group of engineering and manufacturing facilities." />
          <div className="footprint-grid">
            {company.operatingFootprint.map((item) => <article className="footprint-card" key={item.label}>
              <span className="footprint-value">{item.value}</span><span>{item.label}</span><small>{item.detail}</small>
            </article>)}
          </div>
          <p className="footprint-note">{company.footprintSourceNote}</p>
        </div>
      </section>
      <section className="section about-ipr">
        <div className="container ipr-layout">
          <div className="ipr-copy"><span className="eyebrow eyebrow-light">Research & intellectual property</span><h2>Ideas are the beginning.<br /><em>IPR marks the progress.</em></h2><p>Otrinee reports a portfolio of 49 patents and intellectual property rights. Individual patent titles, jurisdictions and filing dates were not included in the materials provided.</p><Link to="/whats-new" className="button button-outline-light">Company milestones <ArrowUpRight size={17} /></Link></div>
          <div className="ipr-count"><span>COMPANY-REPORTED PORTFOLIO</span><strong>49</strong><small>Patents & IPRs</small><i>INDIGENOUS INNOVATION / INDIA</i></div>
        </div>
      </section>
      <section className="section about-certifications">
        <div className="container"><div className="section-heading-row"><SectionHeading eyebrow="Company credentials" title="Committed to responsible practice" description="Credentials listed on Otrinee’s existing website. Confirm current certificate copies, scope and validity directly with the company." /><ShieldCheck className="credential-heading-icon" size={31} /></div><div className="credentials-grid">{certifications.map((item, index) => <article className="credential-card" key={item.name}><span className="credential-index">0{index + 1} / CREDENTIAL</span><span className="credential-mark"><ShieldCheck size={22} /></span><h3>{item.name}</h3><p>{item.label}</p></article>)}</div></div>
      </section>
      <section className="section section-contact-cta"><div className="container contact-cta-inner"><div><span className="eyebrow eyebrow-light">Partner with Otrinee</span><h2>Have an engineering challenge?</h2><p>Let’s understand your requirements and explore an application-led solution.</p></div><Link to="/contact" className="button button-white">Start a conversation <ArrowUpRight size={17} /></Link></div></section>
    </>
  );
}
