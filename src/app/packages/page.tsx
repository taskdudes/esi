import type { Metadata } from "next";
import MainLayout from "@/components/layout/MainLayout";
import PackagesPageContent from "@/components/pages/PackagesPage";

export const metadata: Metadata = {
  title: "Service Packages | Expert Air Systems",
  description: "Explore appliance installation, repair and maintenance services from Expert Air Systems.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <MainLayout>
      <PackagesPageContent />
    </MainLayout>
  );
}
