import { NavbarWrapper } from "@/components/organisms/navbar-wrapper"
import { CustomCursor } from "@/components/atoms/cursor";
import { MotionConfig } from "motion/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  description:
    "Portfolio of Khoirul Husein, a full-stack developer based in Bekasi, Indonesia. Web platforms for Universitas Pancasila, built with React, Next.js, TypeScript, and Laravel.",
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-9999 focus:bg-foreground focus:px-4 focus:py-3 focus:text-sm focus:text-background"
      >
        Skip to content
      </a>
      <CustomCursor />
      <NavbarWrapper />
      {children}
    </MotionConfig>
  )
}
