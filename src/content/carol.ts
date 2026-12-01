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
const cover = (slug: string) => asset("images/projects/" + slug + "/cover.webp")

// Projects from Carol's previous site. TODO: the years are filler; confirm them.
// The title is also painted large on the coloured tile the blob uncovers, so short titles read best.
const projects: MoltenWork[] = [
  { title: "Artistory", kind: "Mobile App", year: "2025", tile: "#4aa3ff", image: cover("artistory") },
  { title: "Nebula", kind: "SaaS Dashboard", year: "2025", tile: "#ff6a1a", image: cover("nebula") },
  { title: "Wimbo", kind: "Music Game", year: "2024", tile: "#3fe0c5", image: cover("wimbo") },
  { title: "CHAO", kind: "Mobile App", year: "2024", tile: "#9ff27a", image: cover("chao") },
  { title: "Ignition", kind: "Web App", year: "2023", tile: "#c9a7ff", image: cover("ignition") },
  { title: "PAID Network", kind: "Landing Page", year: "2023", tile: "#8ad1ff", image: cover("paid-network") },
  { title: "PAID India", kind: "Landing Page", year: "2022", tile: "#ffc2a1", image: cover("paid-india") },
  { title: "Apollo X", kind: "Landing Page", year: "2022", tile: "#ff4b3a", image: cover("apollo-x") },
  { title: "ELIM5", kind: "E-commerce", year: "2021", tile: "#ff8fd0", image: cover("elim5") },
  { title: "Paybit Club", kind: "Website", year: "2021", tile: "#9ff27a", image: cover("paybit-club") },
  { title: "BitGame Pro", kind: "Website", year: "2020", tile: "#c9a7ff", image: cover("bitgame-pro") },
  { title: "Paybit Rewards", kind: "Web Design", year: "2020", tile: "#8ad1ff", image: cover("paybit-rewards") },
]

/** "Health Portal" -> "health-portal": the address of each case study page. */
export const slugOf = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")

// every card opens its internal case study page
export const works: MoltenWork[] = projects.map((w) => ({ ...w, href: "#/work/" + slugOf(w.title) }))

export const carol: MoltenInkTemplateProps = {
  // Wordmark: a bold first name with the surname after it.
  name: "Carol",
  script: "Agurcia",
  fullName: "Carol Agurcia",
  tagline: "Senior UI/UX Designer · Product, systems & research",

  nav: [
    { label: "Work", href: "#mit-works" },
    { label: "About", href: "#mit-about" },
    { label: "Contact", href: "#mit-contact" },
  ],

  reelLabel: "Selected work 2020 — 2025",
  reelTitle: "Design that ships.",
  reelImage: PLACEHOLDER + "reel.webp", // TODO: Carol's showreel or hero shot
  heroImage: asset("images/hero.webp"),
  footImage: PLACEHOLDER + "glove.webp", // TODO: optional; keep or replace

  kicker: "About Carol",
  manifesto: [
    "I design",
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
