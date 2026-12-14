import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import ServicesPageContent from "@/components/pages/ServicesPage";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Services | Expert Air Systems",
  description: site.servicesIntro.description,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <MainLayout>
      <ServicesPageContent />
    </MainLayout>
  );
}
