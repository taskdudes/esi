"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";

export function BrandMark({ footer = false, eager = false }: { footer?: boolean; eager?: boolean }) {
  const pathname = usePathname();
  const homeHref = pathname === "/" ? "#home" : "/#home";

  return (
    <Link className={`brand-mark${footer ? " brand-mark--light" : ""}`} href={homeHref} aria-label={site.accessibility.logo}>
      <Image className="brand-image" src="/images/EAS-Logo.png" width={4167} height={1779} alt="" aria-hidden="true" loading={eager ? "eager" : undefined} fetchPriority={eager ? "high" : undefined} />
    </Link>
  );
}
