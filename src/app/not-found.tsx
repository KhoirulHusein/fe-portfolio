import type { Metadata } from "next";
import Link from "next/link";
import { Diamond } from "@/components/atoms/diamond";

export const metadata: Metadata = { title: "Page not found" };

const links = [
  { href: "/", label: "Back to home" },
  { href: "/#project", label: "See projects" },
];

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="outline-none min-h-screen bg-background text-foreground flex flex-col justify-center max-w-7xl mx-auto px-6 md:px-10 lg:px-16 py-28">
      <p className="flex items-center gap-2 text-xs tracking-widest uppercase text-muted-foreground [font-family:var(--font-instrument-sans)]">
        <Diamond size={7} className="text-accent" />
        Error 404
      </p>
      <h1 className="mt-8 font-black leading-[0.9] tracking-[-0.04em] text-[clamp(3.5rem,12vw,10rem)] [font-family:var(--font-fraunces)]">
        Page not found
      </h1>
      <p className="mt-8 max-w-md leading-relaxed text-muted-foreground [font-family:var(--font-instrument-sans)]">
        The link may be old, or the address has a typo.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="border border-foreground px-6 py-3.5 text-xs tracking-widest uppercase font-medium hover:bg-foreground hover:text-background transition-colors duration-300 [font-family:var(--font-instrument-sans)]"
          >
            {label}
          </Link>
        ))}
      </div>
    </main>
  );
}
