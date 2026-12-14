import { BadgeCheck, CalendarCheck2, CircleDollarSign, Headset, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/site";
import { whatsappBookingHref } from "@/lib/constants";

const reasons = [
  { title: "Experienced Technicians", description: "Professional support for installation, repair and maintenance requests.", icon: Wrench },
  { title: "Reliable Service", description: "Service availability and visit details are confirmed with the team when you book.", icon: ShieldCheck },
  { title: "Transparent Pricing", description: "Recommended work and applicable charges are explained before work begins.", icon: CircleDollarSign },
  { title: "Quality Workmanship", description: "Careful appliance service focused on the work agreed with you.", icon: BadgeCheck },
  { title: "Convenient Booking", description: "Reach the team by phone or WhatsApp to arrange a service request.", icon: CalendarCheck2 },
  { title: "Customer-Focused Support", description: "Share your appliance and locality so the team can confirm availability.", icon: Headset },
];

export function PageHero({ pageName, title, description, eyebrow = "Expert Air Systems" }: { pageName: string; title: string; description: string; eyebrow?: string }) {
  return (
    <section className="inner-page-hero">
      <div className="wrap inner-page-hero-content">
        <nav className="page-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{pageName}</span></nav>
        <p className="section-label"><span />{eyebrow}</p>
        <h1>{title}</h1>
        <p className="inner-page-lead">{description}</p>
      </div>
    </section>
  );
}

export function WhatsAppCTA({ title, description, service }: { title: string; description: string; service?: string }) {
  return (
    <section className="inner-page-cta">
      <div className="wrap inner-page-cta-content">
        <div><h2>{title}</h2><p>{description}</p></div>
        <a className="button button-primary" href={whatsappBookingHref(service)} target="_blank" rel="noreferrer">{site.cta.action}</a>
      </div>
    </section>
  );
}

export function WhyChooseSection({ title = "Why Choose EAS", description = "Support for the appliance services listed by Expert Air Systems." }: { title?: string; description?: string }) {
  return (
    <section className="inner-page-section">
      <div className="wrap inner-page-stack">
        <div className="inner-section-heading"><p className="section-label"><span />Why EAS</p><h2>{title}</h2><p>{description}</p></div>
        <div className="feature-grid">
          {reasons.map(({ title: featureTitle, description: featureDescription, icon: Icon }) => <article className="feature-card glass" key={featureTitle}>
            <span className="feature-icon"><Icon size={23} /></span><h3>{featureTitle}</h3><p>{featureDescription}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}

export function FAQSection() {
  return (
    <section className="inner-page-section inner-faq-section">
      <div className="wrap inner-page-stack">
        <div className="inner-section-heading"><p className="section-label"><span />Frequently Asked Questions</p><h2>{site.faqIntro.title}</h2><p>{site.faqIntro.description}</p></div>
        <div className="faq-list">
          {site.faqs.map((faq) => <details className="faq-item" key={faq.question}><summary>{faq.question}<span className="faq-plus" aria-hidden="true">+</span></summary><p>{faq.answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}

export type PageReason = { title: string; description: string; icon: LucideIcon };
