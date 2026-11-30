import type { MoltenInkTemplateProps, MoltenWork } from "@/components/ui/molten-ink-template"

/**
 * Carol Agurcia: portfolio content.
 *
 * Everything the page shows comes from this file. Entries marked TODO are
 * placeholders to replace with Carol's real projects, links and images.
 *
 * Images: put files in /public/images and reference them as asset("images/<file>")
 * (a bare "/images/<file>" breaks on GitHub Pages, which serves from a sub-path).
 * - Work cards: transparent PNG/WebP cut-outs, square, about 640×640
 *   (device mockups, product renders or key UI pieces read best).
 * - Hero cut-out: transparent, about 558×880 (portrait).
 * - Footer cut-out: transparent, about 433×848 (portrait).
 * - Showreel: a wide cover image, about 1536×1024.
 */

/** URL for a file in /public, correct both locally and on GitHub Pages: asset("images/fintech.webp"). */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, "")

// Template placeholder images (hosted by the template author). TODO: replace with Carol's.
const PLACEHOLDER = "https://kedhar-components.pages.dev/molten-ink-template/"
const placeholderWork = (n: number) => PLACEHOLDER + "gadget-" + String(n).padStart(2, "0") + ".webp"

// TODO: replace with Carol's real case studies (title, discipline, year, colour, link).
// The title is also painted large on the coloured tile the blob uncovers, so short titles read best.
export const works: MoltenWork[] = [
  { title: "Fintech App", kind: "Product Design", year: "2026", tile: "#ff4b3a", image: placeholderWork(1) },
  { title: "Health Portal", kind: "UX Research", year: "2026", tile: "#9ff27a", image: placeholderWork(2) },
  { title: "Design System", kind: "Systems", year: "2025", tile: "#ff6a1a", image: placeholderWork(3) },
  { title: "E-commerce", kind: "UI Design", year: "2025", tile: "#c9a7ff", image: placeholderWork(4) },
  { title: "Analytics", kind: "Product Design", year: "2025", tile: "#4aa3ff", image: placeholderWork(5) },
  { title: "Travel App", kind: "Mobile", year: "2024", tile: "#ffc2a1", image: placeholderWork(6) },
  { title: "Banking", kind: "UX Strategy", year: "2024", tile: "#ff8fd0", image: placeholderWork(7) },
  { title: "Onboarding", kind: "Prototype", year: "2024", tile: "#3fe0c5", image: placeholderWork(8) },
  { title: "Edtech", kind: "Product Design", year: "2023", tile: "#ffb000", image: placeholderWork(9) },
  { title: "Smart Home", kind: "Interaction", year: "2023", tile: "#8ad1ff", image: placeholderWork(10) },
  { title: "Rebrand", kind: "Brand & UI", year: "2022", tile: "#ff4b3a", image: placeholderWork(11) },
  { title: "Wearable", kind: "Mobile", year: "2022", tile: "#9ff27a", image: placeholderWork(12) },
]

export const carol: MoltenInkTemplateProps = {
  // Wordmark: a bold first name with the surname written in script after it.
  name: "Carol",
  script: "agurcia",
  fullName: "Carol Agurcia",
  tagline: "Senior UI/UX Designer · Product, systems & research",

  nav: [
    { label: "Work", href: "#mit-works" },
    { label: "About", href: "#mit-about" },
    { label: "Contact", href: "#mit-contact" },
  ],

  reelLabel: "Selected work 2022 — 2026",
  reelTitle: "Design that ships.",
  reelImage: PLACEHOLDER + "reel.webp", // TODO: Carol's showreel or hero shot
  heroImage: PLACEHOLDER + "console.webp", // TODO: a transparent cut-out of Carol's work
  footImage: PLACEHOLDER + "glove.webp", // TODO: optional; keep or replace

  kicker: "About Carol",
  manifesto: [
    "Carol designs",
    "products people enjoy using:",
    "clear interfaces, solid systems",
    "and research that ships.",
  ],

  works,

  email: "hello@carolagurcia.com", // TODO: Carol's real email
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" }, // TODO: Carol's profile URL
    { label: "Dribbble", href: "https://dribbble.com/" }, // TODO: or Behance; remove if unused
  ],
  signoff: "Let's talk",
  footNote: "Product Design · UX Research · Design Systems",
}
