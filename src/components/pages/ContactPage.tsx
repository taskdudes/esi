import Link from "next/link";
import { ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import { MapCard } from "@/components/sections/ServiceCoverage/MapCard";
import ContactForm from "@/components/pages/ContactForm";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { site } from "@/data/site";
import { phoneHref } from "@/lib/constants";
import { getMapsOpenUrl } from "@/lib/maps";

const nextSteps = [
  "Fill in the service enquiry form.",
  "Send your message to us on WhatsApp.",
  "Our team confirms your visit details.",
];

export default function ContactPage() {
  return (
    <div className="contact-redesign">
      <section className="contact-hero">
        <div className="wrap contact-container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <h1>Contact Us</h1>
          <p>Tell us what you need and our Hyderabad team will help you arrange a service.</p>
        </div>
      </section>

      <section className="contact-strip-section" aria-label="Contact options">
        <div className="wrap contact-container contact-strip">
          <a className="contact-strip-card" href={phoneHref}>
            <span className="contact-strip-icon"><Phone size={20} aria-hidden="true" /></span>
            <span><strong>Call Us</strong><small>{site.phone}</small></span>
          </a>
          <a className="contact-strip-card contact-strip-whatsapp" href={site.whatsappHref} target="_blank" rel="noreferrer">
            <span className="contact-strip-icon"><WhatsAppIcon className="whatsapp-icon" /></span>
            <span><strong>WhatsApp</strong><small>Chat with our team</small></span>
          </a>
          <div className="contact-strip-card">
            <span className="contact-strip-icon"><MapPin size={20} aria-hidden="true" /></span>
            <span><strong>Location</strong><small>{site.area}</small></span>
          </div>
        </div>
      </section>

      <section className="contact-main-section" id="contact">
        <div className="wrap contact-container contact-main-grid">
          <ContactForm />
          <aside className="contact-sidebar" aria-label="Service area and next steps">
            <div className="contact-sidebar-heading">
              <p className="section-label"><span />Our Service Area</p>
              <h2>Based in {site.area}</h2>
              <p>Reach out to discuss service availability for your locality.</p>
            </div>
            <MapCard variant="contact" />
            <a className="button button-outline contact-map-link" href={getMapsOpenUrl()} target="_blank" rel="noopener noreferrer">
              Open in Maps <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <div className="contact-next-steps">
              <h2>What happens next</h2>
              <ol>
                {nextSteps.map((step) => <li key={step}><span><Check size={15} aria-hidden="true" /></span>{step}</li>)}
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
