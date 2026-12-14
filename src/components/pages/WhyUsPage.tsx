import Link from "next/link";
import { ArrowRight, BadgeCheck, CalendarCheck2, Check, CircleCheck, CircleDollarSign, Clock3, Headset, SearchCheck, ShieldCheck, Star, UsersRound, Wrench, ClipboardList } from "lucide-react";
import { site } from "@/data/site";
import { phoneHref, whatsappBookingHref } from "@/lib/constants";

const trustItems = [
  { value: site.hero.experience, label: site.hero.experienceCaption, Icon: Clock3 },
  { value: site.hero.customers, label: site.hero.customersCaption, Icon: UsersRound },
  { value: site.hero.rating, label: site.hero.ratingCaption, Icon: Star },
  { value: site.trust[1].title, label: site.trust[1].caption, Icon: ShieldCheck },
];

const reasons = [
  { title: "Experienced Technicians", description: "Professional support for installation, repair and maintenance requests.", Icon: Wrench },
  { title: "Reliable Service", description: "Service availability and visit details are confirmed when you book.", Icon: ShieldCheck },
  { title: "Transparent Pricing", description: "Recommended work and applicable charges are explained before work begins.", Icon: CircleDollarSign },
  { title: "Quality Workmanship", description: "Careful appliance service focused on the work agreed with you.", Icon: BadgeCheck },
  { title: "Convenient Booking", description: "Reach the team by phone or WhatsApp to arrange a service request.", Icon: CalendarCheck2 },
  { title: "Customer-Focused Support", description: "Share your appliance and locality so the team can confirm availability.", Icon: Headset },
];

const processSteps = [
  { title: "Book Your Service", description: "Call us or send a WhatsApp message.", Icon: ClipboardList },
  { title: "Technician Confirmation", description: "The team confirms your visit details.", Icon: Check },
  { title: "Inspection", description: "We check the appliance and explain any charges.", Icon: SearchCheck },
  { title: "Service & Repair", description: "Work begins on the agreed tasks.", Icon: Wrench },
  { title: "Service Completion", description: "We check the appliance with you.", Icon: CircleCheck },
];

export default function WhyUsPage() {
  return (
    <div className="why-us-page">
      <section className="why-us-hero">
        <div className="wrap why-us-container">
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Why Us</span>
          </nav>
          <h1>Why Choose Expert Air Systems</h1>
          <p>Dependable installation, repair and maintenance for your home appliances.</p>
          <div className="why-us-hero-actions">
            <a className="button button-primary" href={whatsappBookingHref()} target="_blank" rel="noreferrer">Book on WhatsApp</a>
            <a className="button button-outline" href={phoneHref}>Call Now</a>
          </div>
        </div>
      </section>

      <section className="why-us-trust-section" aria-label={site.navigationLabels.serviceBenefits}>
        <div className="wrap why-us-container">
          <ul className="why-us-trust-strip">
            {trustItems.map(({ value, label, Icon }) => (
              <li key={label}>
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
                <span><strong>{value}</strong><small>{label}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="why-us-section why-us-commitment-section" id="why-us">
        <div className="wrap why-us-container why-us-commitment-layout">
          <div className="why-us-intro">
            <p className="section-label"><span />Why EAS</p>
            <h2>Why Customers Choose Us</h2>
            <div className="why-us-commitment-copy">
              <h3>Our Commitment</h3>
              <p>At EAS, we focus on providing dependable installation, repair and maintenance services for essential home appliances.</p>
            </div>
          </div>
          <div className="why-us-reasons">
            {reasons.map(({ title, description, Icon }) => (
              <article className="why-us-reason" key={title}>
                <span className="why-us-reason-icon"><Icon size={19} aria-hidden="true" /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="why-us-section why-us-process-section">
        <div className="wrap why-us-container why-us-process-stack">
          <div className="why-us-section-heading">
            <p className="section-label"><span />Our Service Process</p>
            <h2>Clear steps from booking to completion</h2>
          </div>
          <ol className="why-us-timeline">
            {processSteps.map(({ title, description, Icon }, index) => (
              <li className="why-us-step" key={title}>
                <div className="why-us-step-marker">
                  <span className="why-us-step-number">0{index + 1}</span>
                  <span className="why-us-step-icon"><Icon size={22} aria-hidden="true" /></span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="why-us-coverage-banner">
        <div className="wrap why-us-container why-us-coverage-content">
          <div>
            <p className="section-label"><span />Service Coverage</p>
            <h2>Based in {site.area}</h2>
            <p>Share your locality and we’ll confirm service availability for your address.</p>
          </div>
          <div className="why-us-coverage-actions">
            <a className="button button-primary" href={whatsappBookingHref()} target="_blank" rel="noreferrer">Book a Service<ArrowRight size={17} aria-hidden="true" /></a>
            <Link className="button why-us-contact-button" href="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
