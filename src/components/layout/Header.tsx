"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronDown, Menu, Phone, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { BrandMark } from "@/components/layout/BrandMark";
import { site } from "@/data/site";
import { trackCall, trackWhatsApp } from "@/lib/analytics";
import { phoneHref, whatsappHref } from "@/lib/constants";
import { navigationRoute, serviceSectionHref } from "@/lib/navigation";

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [active, setActive] = useState(pathname.startsWith("/services") ? "services" : "home");
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 28));

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("main section[id]")];
    const observer = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (current) setActive(current.target.id);
    }, { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5, 0.8] });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  const openMenu = () => menuRef.current?.showModal();
  const closeMenu = () => menuRef.current?.close();
  const isNavigationActive = (href: string) => pathname === "/" ? active === href.slice(1) : pathname === navigationRoute(href);
  const servicesActive = pathname.startsWith("/services") || (pathname === "/" && active === "services");

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner wrap">
        <BrandMark eager />
        <nav className="desktop-nav" aria-label={site.navigationLabels.main}>
          {site.navigation.map((item) => "children" in item ? (
            <div className="nav-dropdown" key={item.href}>
              <button className={`nav-link nav-link--dropdown${servicesActive ? " is-active" : ""}`} type="button" aria-expanded={servicesOpen} onClick={() => setServicesOpen((open) => !open)} onMouseEnter={() => setServicesOpen(true)}>
                {servicesActive && <motion.span className="nav-active-pill" layoutId="nav-pill" transition={{ type: "spring", stiffness: 460, damping: 35 }} />}
                <span>{item.label}</span><ChevronDown size={14} />
              </button>
              <AnimatePresence>
                {servicesOpen && <motion.div className="dropdown-panel" initial={{ opacity: 0, y: 8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: 0.98 }} transition={{ duration: 0.18 }} onMouseLeave={() => setServicesOpen(false)}>
                  <Link href="/services" onClick={() => setServicesOpen(false)}>All Services<ArrowRight size={14} /></Link>
                  {site.services.map((service) => <Link href={serviceSectionHref(service.title)} key={service.title} onClick={() => setServicesOpen(false)}>{service.title}<ArrowRight size={14} /></Link>)}
                </motion.div>}
              </AnimatePresence>
            </div>
          ) : <Link className={`nav-link${isNavigationActive(item.href) ? " is-active" : ""}`} href={navigationRoute(item.href)} key={item.href}>
            {isNavigationActive(item.href) && <motion.span className="nav-active-pill" layoutId="nav-pill" transition={{ type: "spring", stiffness: 460, damping: 35 }} />}
            <span>{item.label}</span>
          </Link>)}
        </nav>
        <div className="header-actions">
          <a className="header-phone" href={phoneHref} onClick={trackCall}><Phone size={16} fill="currentColor" /><span>{site.phone}</span></a>
          <a className="whatsapp-button" href={whatsappHref} target="_blank" rel="noreferrer" aria-label={site.accessibility.whatsapp} title={site.accessibility.whatsapp} onClick={trackWhatsApp}>
            <WhatsAppIcon className="whatsapp-icon" />
          </a>
          <button className="menu-trigger" type="button" aria-label={site.accessibility.openMenu} onClick={openMenu}><Menu size={24} /></button>
        </div>
      </div>
      <dialog ref={menuRef} className="mobile-menu-dialog">
        <div className="mobile-menu-top"><BrandMark /><button className="icon-button" type="button" aria-label={site.accessibility.closeMenu} onClick={closeMenu}><X /></button></div>
        <nav aria-label={site.navigationLabels.mobile} className="mobile-nav">
          {site.navigation.map((item, index) => <motion.div key={item.href} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.055, duration: 0.24 }}><Link href={navigationRoute(item.href)} onClick={closeMenu}>{item.label}<ArrowRight size={17} /></Link></motion.div>)}
        </nav>
        <a className="mobile-menu-call" href={phoneHref} onClick={trackCall}><Phone size={18} />{site.phone}</a>
      </dialog>
    </header>
  );
}
