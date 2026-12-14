import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck2, CircleDollarSign, Headset, Phone, Wrench } from "lucide-react";
import { site } from "@/data/site";
import { phoneHref, whatsappBookingHref } from "@/lib/constants";
import { serviceSectionId } from "@/lib/navigation";

const services = [
  {
    title: "AC",
    offer: site.offers[0],
    description: "Installation, servicing, repair and maintenance for your AC.",
    tags: ["Installation", "Servicing", "Repair", "Maintenance"],
  },
  {
    title: "Copper Piping",
    offer: site.offers[1],
    description: "AC piping installation for your air conditioning system.",
    tags: ["AC piping installation"],
  },
  {
    title: "Refrigerator",
    offer: site.offers[2],
    description: "Troubleshooting, cooling repair and maintenance for refrigerators.",
    tags: ["Troubleshooting", "Cooling repair", "Maintenance"],
  },
  {
    title: "Washing Machine",
    offer: site.offers[3],
    description: "Repair, servicing and maintenance for washing machines.",
    tags: ["Repair", "Servicing", "Maintenance"],
  },
  {
    title: "Geyser",
    offer: site.offers[4],
    description: "Installation, troubleshooting and repair for home geysers.",
    tags: ["Installation", "Troubleshooting", "Repair"],
  },
  {
    title: "LPG Pipeline",
    offer: site.offers[5],
    description: "LPG pipeline installation for residential and commercial properties.",
    tags: ["Residential", "Commercial"],
  },
];

const serviceBenefits = [
  { title: "Experienced Technicians", Icon: Wrench },
  { title: "Transparent Pricing", Icon: CircleDollarSign },
  { title: "Convenient Booking", Icon: CalendarCheck2 },
  { title: "Customer Support", Icon: Headset },
];

export default function ServicesPage() {
  return (
    <div className="services-page-content">
      <section className="services-page-hero">
        <div className="wrap services-page-container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Services</span>
          </nav>
          <h1>Home Appliance Services</h1>
          <p>Professional installation, repair and maintenance for your home appliances in Hyderabad.</p>
          <nav className="services-quick-links" aria-label="Jump to a service">
            {services.map((service) => {
              const id = serviceSectionId(service.offer.title);
              return <a href={`#${id}`} key={service.title}>{service.title}</a>;
            })}
          </nav>
        </div>
      </section>

      <section className="services-page-section services-catalog-section" id="services">
        <div className="wrap services-page-container">
          <div className="services-section-heading">
            <p className="section-label"><span />Our services</p>
            <h2>Appliance care, made simple</h2>
            <p>Choose a service to get started. Our team can help with installation, repair and maintenance.</p>
          </div>
          <div className="services-catalog-grid">
            {services.map((service) => (
              <article className="services-catalog-card" id={serviceSectionId(service.offer.title)} key={service.title}>
                <div className="services-catalog-image">
                  <Image
                    src={service.offer.image}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    alt={service.offer.imageAlt}
                  />
                </div>
                <div className="services-catalog-body">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="services-catalog-tags" aria-label={`${service.title} services`}>
                    {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                  <div className="services-catalog-actions">
                    <a className="button button-primary" href={whatsappBookingHref(service.offer.title)} target="_blank" rel="noreferrer">Book Service<ArrowRight size={16} aria-hidden="true" /></a>
                    <a className="services-card-call" href={phoneHref} aria-label={`Call Expert Air Systems about ${service.title}`}><Phone size={15} aria-hidden="true" />Call</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="services-benefits-section" id="why-us" aria-label="Why choose Expert Air Systems">
        <div className="wrap services-page-container">
          <ul className="services-benefits-strip">
            {serviceBenefits.map(({ title, Icon }) => (
              <li key={title}><Icon size={20} aria-hidden="true" /><span>{title}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="services-page-section services-faq-section" id="faqs">
        <div className="wrap services-page-container services-faq-layout">
          <aside className="services-faq-aside">
            <div className="services-section-heading">
              <p className="section-label"><span />{site.faqIntro.eyebrow}</p>
              <h2>{site.faqIntro.title}</h2>
              <p>{site.faqIntro.description}</p>
            </div>
            <div className="services-faq-help">
              <strong>{site.faqIntro.helpTitle}</strong>
              <span>{site.faqIntro.helpDescription}</span>
              <a href={phoneHref}><Phone size={16} aria-hidden="true" />{site.phone}</a>
            </div>
          </aside>
          <div className="services-faq-list" role="region" aria-label="Frequently asked questions">
            {site.faqs.map((faq, index) => (
              <details className="services-faq-item" key={faq.question}>
                <summary aria-controls={`services-faq-answer-${index}`}>
                  <span>{faq.question}</span>
                  <span className="services-faq-plus" aria-hidden="true">+</span>
                </summary>
                <p id={`services-faq-answer-${index}`}>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="services-page-cta">
        <div className="wrap services-page-container services-page-cta-content">
          <div>
            <h2>Need help with an appliance?</h2>
            <p>Contact Expert Air Systems to arrange your service.</p>
          </div>
          <div className="services-page-cta-actions">
            <a className="button button-primary" href={whatsappBookingHref()} target="_blank" rel="noreferrer">Book on WhatsApp</a>
            <a className="button button-outline" href={phoneHref}>Call Now</a>
          </div>
        </div>
      </section>
    </div>
  );
}
