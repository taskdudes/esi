import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import WhyUsPageContent from "@/components/pages/WhyUsPage";

export const metadata: Metadata = {
  title: "Why Choose EAS | Expert Air Systems",
  description: "Learn about Expert Air Systems’ appliance service approach in Himayatnagar, Hyderabad.",
  alternates: { canonical: "/why-us" },
};

export default function WhyUsRoute() {
  return (
    <MainLayout>
      <WhyUsPageContent />
    </MainLayout>
  );
}
