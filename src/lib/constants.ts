import { OFFICE, site } from "@/data/site";

export const phoneNumber = site.phone;
export const phoneHref = site.phoneHref;
export const whatsappHref = site.whatsappHref;
export const serviceArea = site.area;
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://expertairsystems.com/").replace(/\/+$/, "");

export function whatsappMessageHref(message: string) {
  return `https://wa.me/${OFFICE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function whatsappBookingHref(serviceName?: string) {
  const bookingRequest = serviceName ? `I want to book this service: ${serviceName}.` : "I want to book a service.";
  const message = `Hello EAS Team,\n\n${bookingRequest}\n\nPlease share the available appointment slots, pricing and booking details.\n\nThank you.`;
  return whatsappMessageHref(message);
}

export function whatsappMobileBookingHref() {
  return whatsappMessageHref(site.cta.mobileBookingMessage);
}

export { OFFICE };
