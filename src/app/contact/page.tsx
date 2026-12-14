import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import ContactPageContent from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  title: "Contact | Expert Air Systems",
  description: "Contact Expert Air Systems in Himayatnagar, Hyderabad, to discuss AC and home appliance services.",
  alternates: { canonical: "/contact" },
};

export default function ContactRoute() {
  return (
    <MainLayout>
      <ContactPageContent />
    </MainLayout>
  );
}
