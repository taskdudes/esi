"use client";

import type { ReactNode, RefObject } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export default function MainLayout({ children, mainRef }: { children: ReactNode; mainRef?: RefObject<HTMLElement | null> }) {
  return (
    <>
      <Header />
      <main id="main-content" ref={mainRef}>{children}</main>
      <Footer />
    </>
  );
}
