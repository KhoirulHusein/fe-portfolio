import type { Metadata } from "next";
import { projectCards } from "@/config/projects.config";

// The page is a client component, so its metadata lives here
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = projectCards.find((p) => p.id === id);
  if (!project) return {};

  const { title, summary: description } = project;
  const url = `/projects/${id}`;
  const images = ["/actionItem/irul.webp"];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", siteName: "Khoirul Husein — Portfolio", url, title, description, images },
    twitter: { card: "summary_large_image", creator: "@khoirulhusein", title, description, images },
  };
}

export default function ProjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
