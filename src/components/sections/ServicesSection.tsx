import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

const serviceImageSources: Record<string, string> = {
  ac: "/images/AC.png",
  fridge: "/images/Refrigerator.png",
  washer: "/images/Washing-Machine.png",
  geyser: "/images/Geyser-EAS.png",
};

function ServiceArtwork({ icon }: { icon: string }) {
  return <Image className="service-image" src={serviceImageSources[icon] ?? serviceImageSources.ac} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw" alt="" aria-hidden="true" />;
}

export function ServicesSection({ breadcrumb = false }: { breadcrumb?: boolean }) {
  const serviceHref = breadcrumb ? "/#contact" : "#contact";
  const Heading = breadcrumb ? "h1" : "h2";

  return (
    <section className={`content-section services-section${breadcrumb ? " services-page-section" : ""}`} id="services">
      <div className="wrap">
        {breadcrumb && <nav className="page-breadcrumb" aria-label="Breadcrumb"><Link href="/#home">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav>}
        <div className="section-stack">
          <div className="section-head">
            <div className="section-intro">
              <p className="section-label"><span />{site.servicesIntro.eyebrow}</p>
              <Heading>{site.servicesIntro.title}</Heading>
              <p>{site.servicesIntro.description}</p>
            </div>
          </div>
          <div className="service-grid">
            {site.services.map((service, index) => <a className={`service-card glass service-card--${index + 1}`} href={serviceHref} key={service.title}>
              <div className={`service-art service-art--${service.icon}`}><ServiceArtwork icon={service.icon} /></div>
              <div className="service-card-caption"><span><strong>{service.title}</strong><small>{service.description}</small></span><span className="service-arrow"><ArrowRight size={19} /></span></div>
            </a>)}
          </div>
        </div>
      </div>
    </section>
  );
}
