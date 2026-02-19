"use client";

import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import Footer from "@/components/shared/Footer/Footer";
import Navbar from "@/components/shared/section/navbar/navbar";
import TopbarCarousel from "../components/shared/section/topbar/topbar";

const hiddenRoutes = [
  "/login",
  "/registration",
  "/forget-password",
  "/otp-verify/",
  "/reset-password/",
  
];

export default function MainLayout({
  children,
  isLoggedin,
}: {
  children: ReactNode;
  isLoggedin: boolean;
}) {
  const pathname = usePathname();
  const shouldHide = hiddenRoutes.some((route) => pathname.startsWith(route));

  return (
    <>
      {!shouldHide && (
        <>
          <TopbarCarousel />
          <SessionProvider>
            <Navbar isLoggedin={isLoggedin} />
          </SessionProvider>
        </>
      )}
      {children}
      {!shouldHide && <Footer />}
    </>
  );
}
