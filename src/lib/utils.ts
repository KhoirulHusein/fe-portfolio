import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** animation-delay for the CSS intros; scaled down on phones via --intro-pace */
export const introDelay = (seconds: number) => `calc(var(--intro-pace) * ${seconds}s)`
