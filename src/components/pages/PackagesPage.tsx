import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleDollarSign, MessageCircle, Phone, ShieldCheck, Wrench } from "lucide-react";
import { site } from "@/data/site";
import { phoneHref, whatsappBookingHref } from "@/lib/constants";

const acServices = [
  { title: "AC General Service", description: "AC servicing and maintenance for your home." },
  { title: "AC Installation", description: "Professional AC installation service." },
  { title: "AC Uninstallation & Installation", description: "AC uninstallation and installation service." },
  { title: "AC Gas Filling", description: "Contact our team to discuss AC gas filling." },
];

const otherServices = [
  { title: "Refrigerator", service: "Refrigerator Repair & Maintenance", offer: site.offers[2] },
  { title: "Washing Machine", service: "Washing Machine Repair & Servicing", offer: site.offers[3] },
  { title: "Geyser", service: "Geyser Installation & Repair", offer: site.offers[4] },
  { title: "Copper Piping", service: "Advanced Copper Piping Solutions", offer: site.offers[1] },
  { title: "LPG Gas Pipeline", service: "LPG Gas Pipeline Installation", offer: site.offers[5] },
];

const reasons = [
  { title: "Experienced Technicians", description: "Professional support for appliance service requests.", Icon: Wrench },
  { title: "Reliable Service", description: "Visit details are confirmed with the team when you book.", Icon: ShieldCheck },
  { title: "Transparent Pricing", description: "Applicable charges are explained before work begins.", Icon: CircleDollarSign },
];

export default function PackagesPage() {
  return (
    <div className="packages-page">
      <section className="packages-hero">
        <div className="wrap packages-container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Packages</span>
          </nav>
          <h1>Home Appliance Service Packages</h1>
          <p className="packages-hero-lead">Book trusted appliance care for your home in Hyderabad.</p>
          <div className="packages-hero-actions">
            <a className="button button-primary" href={whatsappBookingHref()} target="_blank" rel="noreferrer">Book on WhatsApp</a>
            <a className="button button-outline" href={phoneHref}>Call Now</a>
          </div>
        </div>
      </section>

      <section className="packages-section" id="packages-ac">
        <div className="wrap packages-container packages-section-stack">
          <div className="packages-section-heading">
            <p className="section-label"><span />AC services</p>
            <h2>Air Conditioning</h2>
          </div>
          <div className="ac-services-panel">
            <div className="ac-services-image">
              <Image src={site.offers[0].image} fill sizes="(max-width: 760px) 100vw, 34vw" alt={site.offers[0].imageAlt} />
            </div>
            <div className="ac-services-list">
              {acServices.map((service) => (
                <article className="ac-service-row" key={service.title}>
                  <div className="ac-service-copy">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  <a className="button button-primary ac-service-book" href={whatsappBookingHref(service.title)} target="_blank" rel="noreferrer">Book</a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="packages-section packages-other-section" id="packages-other">
        <div className="wrap packages-container packages-section-stack">
          <div className="packages-section-heading">
            <p className="section-label"><span />Other services</p>
            <h2>Appliance & Home Services</h2>
          </div>
          <div className="package-grid">
            {otherServices.map((service) => (
              <article className="package-card" key={service.title}>
                <div className="package-card-image">
                  <Image src={service.offer.image} fill sizes="(max-width: 700px) 100vw, (max-width: 1023px) 50vw, 33vw" alt={service.offer.imageAlt} />
                </div>
                <div className="package-card-body">
                  <h3>{service.title}</h3>
                  <p>{service.offer.description}</p>
                  <div className="package-other-actions">
                    <a className="button button-primary package-other-book" href={whatsappBookingHref(service.service)} target="_blank" rel="noreferrer">Book Service<ArrowRight size={16} aria-hidden="true" /></a>
                    <a className="package-other-call" href={phoneHref} aria-label={`Call Expert Air Systems about ${service.title}`}><Phone size={15} aria-hidden="true" />Call</a>
                  </div>
                </div>
              </article>
            ))}
            <article className="package-card package-card-contact">
              <div className="package-card-contact-art" aria-hidden="true"><MessageCircle size={42} strokeWidth={1.6} /></div>
              <div className="package-card-body">
                <h3>Need something else?</h3>
                <p>Message our team to ask about another home appliance service.</p>
                <a className="button button-primary" href={whatsappBookingHref()} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
              </div>
            </article>
          </div>
          <p className="packages-pricing-note">Charges are confirmed before work begins.</p>
        </div>
      </section>

      <section className="packages-section packages-why-section" id="why-us">
        <div className="wrap packages-container packages-section-stack">
          <div className="packages-section-heading">
            <p className="section-label"><span />Why EAS</p>
            <h2>Why Choose Us</h2>
          </div>
          <div className="packages-reasons">
            {reasons.map(({ title, description, Icon }) => (
              <article className="packages-reason" key={title}>
                <span className="packages-reason-icon"><Icon size={18} aria-hidden="true" /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="packages-cta">
        <div className="wrap packages-container packages-cta-content">
          <div>
            <h2>Ready to book a service?</h2>
            <p>Contact Expert Air Systems to discuss what you need.</p>
          </div>
          <a className="button button-primary" href={whatsappBookingHref()} target="_blank" rel="noreferrer">{site.cta.action}</a>
        </div>
      </section>
    </div>
  );
}
