'use client'

import { usePathname } from "next/navigation";
import Header from "@/app/_components/Header";
import Footer from "@/app/_components/Footer";
import BackToBannerButton from "@/components/ui/BackToBannerButton";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  return (
    <>
      {!isHomePage && <Header />}
      
      {children}

      {!isHomePage && <Footer />}
      {!isHomePage && <BackToBannerButton />}
    </>
  );
}
