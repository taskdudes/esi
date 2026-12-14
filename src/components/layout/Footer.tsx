"use client";

import { MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { BrandMark } from "@/components/layout/BrandMark";
import { site } from "@/data/site";
import { trackCall, trackWhatsApp } from "@/lib/analytics";
import { phoneHref, whatsappHref } from "@/lib/constants";
import { navigationRoute, serviceSectionHref } from "@/lib/navigation";

export function Footer() {

  return (
    <footer className="site-footer">
      <div className="wrap footer-main">
        <div className="footer-brand"><BrandMark footer /><p>{site.footer.description}</p><span className="footer-area"><MapPin size={15} />{site.area}</span></div>
        <div className="footer-column"><h3>{site.footer.quickLinks}</h3>{site.navigation.map((item) => <Link href={navigationRoute(item.href)} key={item.href}>{item.label}</Link>)}</div>
        <div className="footer-column"><h3>{site.footer.servicesTitle}</h3>{site.offers.map((service) => <Link href={serviceSectionHref(service.title)} key={service.title}>{service.title}</Link>)}</div>
        <div className="footer-column footer-contact"><h3><Link href={navigationRoute("#coverage")}>{site.footer.contactTitle}</Link></h3><a href={phoneHref} onClick={trackCall}><Phone size={16} />{site.phone}</a><a href={whatsappHref} target="_blank" rel="noreferrer" title={site.accessibility.whatsapp} onClick={trackWhatsApp}><WhatsAppIcon className="whatsapp-icon footer-chat" />WhatsApp</a><span><MapPin size={16} />{site.area}</span></div>
      </div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} {site.footer.copyright}</span><span>{site.footer.serviceAreaLabel}: {site.area}</span></div>
    </footer>
  );
}
