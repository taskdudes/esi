"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/maps";

const serviceOptions = [
  "AC Installation, Repair & Maintenance",
  "Advanced Copper Piping Solutions",
  "Refrigerator Repair & Maintenance",
  "Washing Machine Repair & Servicing",
  "Geyser Installation & Repair",
  "LPG Gas Pipeline Installation",
  "Other",
];

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || !formRef.current) return;
    if (!formRef.current.reportValidity()) return;

    const formData = new FormData(formRef.current);
    const phone = String(formData.get("phone") ?? "").replace(/\D/g, "");
    const localPhone = phone.startsWith("91") && phone.length === 12 ? phone.slice(2) : phone;
    if (!/^[6-9]\d{9}$/.test(localPhone)) {
      setStatus("error");
      setFeedback("Enter a valid 10-digit Indian mobile number.");
      return;
    }

    const popup = window.open("about:blank", "_blank");
    if (!popup) {
      setStatus("error");
      setFeedback("WhatsApp could not be opened. Allow pop-ups or contact us using the WhatsApp button.");
      return;
    }

    submittingRef.current = true;
    popup.opener = null;
    setStatus("loading");
    setFeedback("Preparing your WhatsApp message…");

    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const service = String(formData.get("service") ?? "");
    const date = String(formData.get("date") ?? "");
    const message = String(formData.get("message") ?? "").trim();
    const details = [
      "Hello Expert Air Systems, I would like to enquire about a service.",
      `Name: ${name}`,
      `Phone: ${localPhone}`,
      email ? `Email: ${email}` : "",
      `Service: ${service}`,
      date ? `Preferred date: ${date}` : "",
      `Message: ${message}`,
    ].filter(Boolean).join("\n");

    try {
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
      popup.location.href = buildWhatsAppUrl(details);
      setStatus("success");
      setFeedback("WhatsApp is open with your message drafted. Review it and tap Send to submit your enquiry.");
    } catch {
      popup.close();
      setStatus("error");
      setFeedback("We could not prepare your WhatsApp message. Please try again or contact us by phone.");
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <form className="contact-form glass" ref={formRef} onSubmit={submit} aria-busy={status === "loading"}>
      <div className="contact-form-heading"><p className="section-label"><span />Send an Enquiry</p><h2>Book a Service</h2><p>Share a few details and continue to WhatsApp to review and send your enquiry.</p></div>
      <div className="form-grid">
        <label className="form-field"><span>Full Name</span><input name="name" autoComplete="name" required maxLength={100} /></label>
        <label className="form-field"><span>Phone Number</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={15} placeholder="10-digit mobile number" /></label>
        <label className="form-field"><span>Email <em>(optional)</em></span><input name="email" type="email" autoComplete="email" maxLength={254} /></label>
        <label className="form-field"><span>Service</span><select name="service" required defaultValue=""><option value="" disabled>Select a service</option>{serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}</select></label>
        <label className="form-field form-field--wide"><span>Preferred Date <em>(optional)</em></span><input name="date" type="date" /></label>
        <label className="form-field form-field--wide"><span>Message</span><textarea name="message" rows={4} required maxLength={1500} /></label>
      </div>
      {feedback && <p className={`contact-form-feedback is-${status}`} role={status === "error" ? "alert" : "status"}>{feedback}</p>}
      <button className="button button-primary contact-form-submit" type="submit" disabled={status === "loading"}>{status === "loading" ? <><span className="loading-spinner" />Preparing WhatsApp…</> : <>Continue to WhatsApp<ArrowRight size={18} /></>}</button>
      <p className="contact-form-note">Your enquiry is not submitted until you send the message in WhatsApp.</p>
    </form>
  );
}
