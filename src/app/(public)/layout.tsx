import { NavbarWrapper } from "@/components/organisms/navbar-wrapper"
import { CustomCursor } from "@/components/atoms/cursor";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Khoirul Husein — Full-Stack Developer",
  description:
    "Portfolio of Khoirul Husein, a full-stack developer based in Bekasi, Indonesia. Web platforms for Universitas Pancasila, built with React, Next.js, TypeScript, and Laravel.",
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <CustomCursor />
      <NavbarWrapper />
      {children}
    </>
  )
}
