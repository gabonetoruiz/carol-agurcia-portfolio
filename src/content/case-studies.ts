import { asset } from "@/content/carol"

/**
 * Case study content, one entry per project slug.
 *
 * Artistory's text comes from Carol's previous site. TODO: the rest (and every
 * role, timeline, team and quote line) is filler written from the screens; review it.
 */

export type CaseStudy = {
  summary: string
  facts: { label: string; value: string }[]
  overview: string[]
  challenge: { title: string; body: string }[]
  stats: { value: number; suffix: string; label: string }[]
  process: { step: string; title: string; body: string }[]
  screens: { title: string; caption: string; image: string }[]
  quote: { text: string; by: string }
}

const facts = (...values: string[]) => ["Role", "Timeline", "Team", "Tools"].map((label, i) => ({ label, value: values[i] }))
const steps = (...list: string[][]) => list.map(([title, body], i) => ({ step: "0" + (i + 1), title, body }))
const screens = (slug: string, list: string[][]) =>
  list.map(([title, caption], i) => ({ title, caption, image: asset("images/projects/" + slug + "/" + (i + 1) + ".webp") }))

const studies: Record<string, CaseStudy> = {
  "artistory": {
    summary: "Artistory is a music-based fantasy app that lets users build brackets and compete through artist matchups.",
    facts: facts("UI/UX Designer", "12 weeks", "Product team", "Figma"),
    overview: ["Music fandom, turned into", "a fast, engaging and", "competitive experience,", "without the complexity."],
    challenge: [
      { title: "Emotion meets structure", body: "Music is subjective and emotional, while brackets and competitions are structured by nature. The main challenge was translating that emotional decision-making into a clear, intuitive product that feels playful rather than analytical." },
      { title: "Quick comparisons", body: "Users need to compare artists quickly and confidently, and the experience has to stay fun instead of mentally heavy." },
      { title: "Repeat engagement", body: "The experience also has to give people a reason to come back." },
    ],
    stats: [
      { value: 12, suffix: "", label: "Screens in this case" },
      { value: 3, suffix: "", label: "Core design principles" },
      { value: 1, suffix: "", label: "Decision at a time" },
    ],
    process: steps(
      ["Clarity over complexity", "Break down brackets and matchups into simple, focused steps so users only make one decision at a time."],
      ["Momentum over friction", "Reduce interruptions and keep users moving through fast interactions, immediate feedback, and smooth transitions."],
      ["Emotion through visuals", "Use bold imagery, contrast, and expressive UI to match the energy of music culture and competition."],
      ["Outcome and learnings", "Artistory delivers a competitive music experience that feels intuitive, expressive, and engaging. This project reinforced the importance of sequencing complexity, designing for emotion, and using visual confidence to support decision-making."],
    ),
    screens: screens("artistory", [
      ["Scores", "Your total score, recent rounds and the artists you played."],
      ["Matchup", "Two artists, one focused decision."],
      ["Game start", "One clear button to start playing."],
    ]),
    quote: { text: "Designed for clarity, momentum and emotional engagement.", by: "Design focus · Artistory" },
  },
  "nevula": {
    summary: "A SaaS dashboard that brings sales, inventory and payments together in one workspace for online businesses.",
    facts: facts("UI/UX Designer", "14 weeks", "Product team", "Figma"),
    overview: ["One calm workspace", "for the daily work of", "running a store: sales,", "stock and payments."],
    challenge: [
      { title: "Dense information", body: "Orders, products and money all compete for space. The screen has to stay readable." },
      { title: "Many small tasks", body: "Adding products, checking stock and reviewing payments need short, predictable paths." },
      { title: "Consistency", body: "Tables, forms and dialogs should behave the same way in every module." },
    ],
    stats: [
      { value: 11, suffix: "", label: "Screens in this collection" },
      { value: 3, suffix: "", label: "Core modules" },
      { value: 1, suffix: "", label: "Shared component system" },
    ],
    process: steps(
      ["Research", "Map the daily tasks of a store owner and the data each one needs."],
      ["Define", "Group features into modules with one navigation pattern."],
      ["Design", "Build dark, high-contrast layouts for tables, forms and charts."],
      ["Refine", "Align spacing, states and components across the product."],
    ),
    screens: screens("nevula", [
      ["Inventory", "Searchable tables that are easy to scan."],
      ["Product details", "Photos, prices, variants and stock in clear sections."],
      ["Payments", "Supplier invoices and what is still owed, at a glance."],
    ]),
    quote: { text: "Show the data people need, and keep the rest one step away.", by: "Design principle · Nevula" },
  },
  "wimbo": {
    summary: "A playful music app where people learn, create songs and share them through games and challenges.",
    facts: facts("UI/UX Designer", "12 weeks", "Product team", "Figma"),
    overview: ["Making music should", "feel like play, from", "the first beat to the", "finished song."],
    challenge: [
      { title: "A gentle start", body: "Music tools can intimidate beginners. The first session has to feel easy." },
      { title: "Small screens", body: "A sequencer needs precise touch targets in a landscape layout." },
      { title: "Motivation", body: "Rewards and challenges should bring people back without getting in the way." },
    ],
    stats: [
      { value: 11, suffix: "", label: "Screens in this collection" },
      { value: 3, suffix: "", label: "Main modes" },
      { value: 2, suffix: "", label: "Screen orientations" },
    ],
    process: steps(
      ["Research", "Look at how beginners explore rhythm and where they hesitate."],
      ["Define", "Split the experience into Workshop, Create and Jukebox."],
      ["Design", "Design large, colourful controls and clear progress paths."],
      ["Refine", "Tune feedback, rewards and onboarding moments."],
    ),
    screens: screens("wimbo", [
      ["Sign in", "A quick, friendly entry point."],
      ["Workshop", "A visible path through each lesson."],
      ["Upgrade", "A one-time purchase and a monthly plan, side by side."],
    ]),
    quote: { text: "Learning by playing, one beat at a time.", by: "Design principle · Wimbo" },
  },
  "chao": {
    summary: "A mobile app for a tea house and café: browse the menu, book a table and collect rewards.",
    facts: facts("UI/UX Designer", "8 weeks", "Product team", "Figma"),
    overview: ["The warmth of the café,", "carried into a simple app", "for menus, bookings", "and rewards."],
    challenge: [
      { title: "Brand character", body: "The interface has to feel as warm and distinctive as the place itself." },
      { title: "Fast booking", body: "Reserving a table should take only a few taps." },
      { title: "Rewards at the counter", body: "Points and codes must be quick to show and easy to understand." },
    ],
    stats: [
      { value: 10, suffix: "", label: "Screens in this collection" },
      { value: 3, suffix: "", label: "Key journeys" },
      { value: 1, suffix: "", label: "Warm visual identity" },
    ],
    process: steps(
      ["Research", "Understand how guests choose, book and return."],
      ["Define", "Prioritise menu, reservations and the loyalty card."],
      ["Design", "Apply a soft palette, friendly type and large food imagery."],
      ["Refine", "Simplify forms and confirmation states."],
    ),
    screens: screens("chao", [
      ["Home", "The loyalty program, the story and the services up front."],
      ["Menu", "Dishes presented with photos first."],
      ["Loyalty", "A QR code to collect points at the counter."],
    ]),
    quote: { text: "A small moment of calm, before you even arrive.", by: "Design principle · CHAO" },
  },
  "ignition": {
    summary: "A crowdfunding web app where members explore token sales, stake and manage their participation.",
    facts: facts("UI/UX Designer", "16 weeks", "Product team", "Figma"),
    overview: ["A launchpad that makes", "complex token sales", "clear enough to act on", "with confidence."],
    challenge: [
      { title: "Technical concepts", body: "Staking, tiers and allocations need plain language and visible status." },
      { title: "Trust", body: "Sensitive steps such as verification and transactions must feel safe." },
      { title: "Live information", body: "Upcoming, live and completed sales should be easy to tell apart." },
    ],
    stats: [
      { value: 14, suffix: "", label: "Screens in this collection" },
      { value: 3, suffix: "", label: "Sale states" },
      { value: 1, suffix: "", label: "Dark interface system" },
    ],
    process: steps(
      ["Research", "Review how members discover, join and follow a sale."],
      ["Define", "Structure the product around sales, staking and profile."],
      ["Design", "Design dashboards, dialogs and cards with clear states."],
      ["Refine", "Polish verification and transaction feedback."],
    ),
    screens: screens("ignition", [
      ["Staking", "Balances and history together."],
      ["Profile", "Account, verification and wallets in one place."],
      ["Sales", "Cards that show status at a glance."],
    ]),
    quote: { text: "Every step should say what happens next.", by: "Design principle · Ignition" },
  },
  "paid-network": {
    summary: "A landing page that presents PAID Network's crowdfunding platform, staking model and token utility.",
    facts: facts("UI/UX Designer", "6 weeks", "Product team", "Figma"),
    overview: ["A bold story about", "crowdfunding at scale,", "told one clear section", "at a time."],
    challenge: [
      { title: "Explaining the model", body: "Staking and token utility need to be understood quickly." },
      { title: "Leading to action", body: "Visitors should always see where to go next." },
      { title: "Long page rhythm", body: "Each section needs its own focus while keeping one identity." },
    ],
    stats: [
      { value: 6, suffix: "", label: "Screens in this collection" },
      { value: 1, suffix: "", label: "Scrolling narrative" },
      { value: 2, suffix: "", label: "Key topics: staking and utility" },
    ],
    process: steps(
      ["Research", "Identify what new visitors need to know first."],
      ["Define", "Order the page from promise to proof to action."],
      ["Design", "Create deep purple layouts with bright calls to action."],
      ["Refine", "Balance illustration, data and text."],
    ),
    screens: screens("paid-network", [
      ["Full page", "The whole story in a single scroll."],
      ["Product", "The platform shown in context."],
      ["Raises", "Upcoming opportunities up front."],
    ]),
    quote: { text: "Lead with the promise, then show how it works.", by: "Design principle · PAID Network" },
  },
  "paid-network-asia": {
    summary: "A responsive landing page introducing PAID Network Asia and how to take part in new project launches.",
    facts: facts("UI/UX Designer", "5 weeks", "Product team", "Figma"),
    overview: ["A launch page that", "explains what it is", "and how to join,", "on any screen."],
    challenge: [
      { title: "A new audience", body: "The page introduces the platform to people meeting it for the first time." },
      { title: "Clear steps", body: "Joining has to read as a short, ordered process." },
      { title: "Mobile first reading", body: "Headlines and calls to action must work on narrow screens." },
    ],
    stats: [
      { value: 7, suffix: "", label: "Screens in this collection" },
      { value: 2, suffix: "", label: "Layouts: desktop and mobile" },
      { value: 1, suffix: "", label: "Primary call to action" },
    ],
    process: steps(
      ["Research", "Define the questions a newcomer asks."],
      ["Define", "Outline the hero, about and how-it-works sections."],
      ["Design", "Pair space imagery with strong type and an orange accent."],
      ["Refine", "Adapt every section for mobile."],
    ),
    screens: screens("paid-network-asia", [
      ["Hero", "The value stated at first glance."],
      ["About", "Context in short blocks."],
      ["How it works", "A sequence that is easy to follow."],
    ]),
    quote: { text: "If the first screen is clear, people keep scrolling.", by: "Design principle · PAID Network Asia" },
  },
  "apollo-x": {
    summary: "A landing page for a launchpad that helps crypto startups reach their community.",
    facts: facts("UI/UX Designer", "5 weeks", "Product team", "Figma"),
    overview: ["Lifting startups to", "the moon, with a story", "that is simple to follow", "from top to bottom."],
    challenge: [
      { title: "Standing out", body: "The visual identity needs to be memorable without hiding the message." },
      { title: "How it works", body: "Tiers and allocation must be explained in plain steps." },
      { title: "Responsive imagery", body: "Large artwork has to keep its impact on phones." },
    ],
    stats: [
      { value: 7, suffix: "", label: "Screens in this collection" },
      { value: 2, suffix: "", label: "Layouts: desktop and mobile" },
      { value: 1, suffix: "", label: "Space-inspired identity" },
    ],
    process: steps(
      ["Research", "Gather what founders and backers need to see."],
      ["Define", "Plan a narrative from vision to participation."],
      ["Design", "Compose dark, cinematic sections with clear hierarchy."],
      ["Refine", "Tune type and spacing for small screens."],
    ),
    screens: screens("apollo-x", [
      ["Hero", "A strong first impression."],
      ["Benefits", "Reasons to join, grouped and easy to scan."],
      ["How it works", "The process, step by step."],
    ]),
    quote: { text: "One story, told from launch to landing.", by: "Design principle · Apollo X" },
  },
  "elim5": {
    summary: "An online store with a product catalogue built around quick browsing, filtering and flexible views.",
    facts: facts("UI/UX Designer", "8 weeks", "Product team", "Figma"),
    overview: ["Browsing that stays", "easy, from the first", "wireframe to the", "finished catalogue."],
    challenge: [
      { title: "Finding products", body: "Filters should narrow a large catalogue without confusion." },
      { title: "Comparing items", body: "Different grid views serve different ways of shopping." },
      { title: "Feedback", body: "Hover states must show what can be clicked." },
    ],
    stats: [
      { value: 8, suffix: "", label: "Screens in this collection" },
      { value: 2, suffix: "", label: "Catalogue grid views" },
      { value: 2, suffix: "", label: "Wireframes" },
    ],
    process: steps(
      ["Research", "Study how shoppers scan and filter products."],
      ["Define", "Wireframe the catalogue and its states."],
      ["Design", "Apply the visual style to cards, banners and filters."],
      ["Refine", "Compare grid densities and hover behaviour."],
    ),
    screens: screens("elim5", [
      ["Wireframe", "Structure agreed before style."],
      ["Catalogue", "Products given room to breathe."],
      ["Filters", "Options visible where they are needed."],
    ]),
    quote: { text: "Get the structure right, then add the colour.", by: "Design principle · ELIM5" },
  },
  "paybit-club": {
    summary: "A website that explains Paybit Club, its membership packages and how the service works.",
    facts: facts("UI/UX Designer", "8 weeks", "Product team", "Figma"),
    overview: ["A crypto club made", "understandable, with", "a consistent look", "across every page."],
    challenge: [
      { title: "Many topics", body: "Membership, security and services need a clear structure." },
      { title: "Comparing packages", body: "Plans should be easy to read side by side." },
      { title: "Credibility", body: "The design has to feel orderly and dependable." },
    ],
    stats: [
      { value: 18, suffix: "", label: "Screens in the original project" },
      { value: 1, suffix: "", label: "Style guide" },
      { value: 2, suffix: "", label: "Main colours" },
    ],
    process: steps(
      ["Research", "List the questions members ask before joining."],
      ["Define", "Organise pages around who, what and how."],
      ["Design", "Design black and gold layouts with simple diagrams."],
      ["Refine", "Document type, colour and components in a style guide."],
    ),
    screens: screens("paybit-club", [
      ["Overview", "The complete page at a glance."],
      ["Membership", "Packages compared in columns."],
      ["How it works", "A visual timeline of the process."],
    ]),
    quote: { text: "Consistency is what makes a new idea feel familiar.", by: "Design principle · Paybit Club" },
  },
  "bitgame-pro": {
    summary: "Website design for BitGame Pro, covering the main site, its TV section and its store.",
    facts: facts("UI/UX Designer", "10 weeks", "Product team", "Figma"),
    overview: ["One gaming brand,", "three destinations:", "the site, the channel", "and the store."],
    challenge: [
      { title: "Shared identity", body: "Each destination has its own purpose but must feel like one brand." },
      { title: "Rich content", body: "Videos, games and products need a clear hierarchy." },
      { title: "Discovery", body: "Visitors should move between sections without getting lost." },
    ],
    stats: [
      { value: 3, suffix: "", label: "Page designs" },
      { value: 3, suffix: "", label: "Destinations" },
      { value: 1, suffix: "", label: "Brand identity" },
    ],
    process: steps(
      ["Research", "Review the content each destination must hold."],
      ["Define", "Plan a shared header, navigation and card system."],
      ["Design", "Design editorial layouts for video, games and products."],
      ["Refine", "Align the three pages visually."],
    ),
    screens: screens("bitgame-pro", [
      ["Main site", "The universe introduced."],
      ["TV", "Video content organised in rows."],
      ["Store", "Products ready to browse."],
    ]),
    quote: { text: "Different places, one world.", by: "Design principle · BitGame Pro" },
  },
  "paybit-rewards": {
    summary: "A set of pages that explains Paybit Club's bonus plans with a clear, repeatable layout.",
    facts: facts("UI/UX Designer", "4 weeks", "Product team", "Figma"),
    overview: ["Reward plans laid out", "so each rule can be", "read and compared", "without effort."],
    challenge: [
      { title: "Complex rules", body: "Several bonus types need to be told apart quickly." },
      { title: "Numbers", body: "Percentages and levels must be legible." },
      { title: "Repetition", body: "Pages share a template while keeping their own content." },
    ],
    stats: [
      { value: 5, suffix: "", label: "Bonus plan pages" },
      { value: 1, suffix: "", label: "Reusable template" },
      { value: 2, suffix: "", label: "Main colours" },
    ],
    process: steps(
      ["Research", "Break each plan into its rules."],
      ["Define", "Create one page structure for all plans."],
      ["Design", "Use diagrams and large figures on a dark background."],
      ["Refine", "Check hierarchy and consistency."],
    ),
    screens: screens("paybit-rewards", [
      ["Profit", "Distribution shown visually."],
      ["Residual", "Levels in a clear order."],
      ["Team matching", "The same structure, easy to compare."],
    ]),
    quote: { text: "Explain it once, then repeat the pattern.", by: "Design principle · Paybit Rewards" },
  },
}

export const caseStudy = (slug: string): CaseStudy => studies[slug]
