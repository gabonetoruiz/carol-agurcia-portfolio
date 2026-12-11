import * as React from "react"
import { CaseStudyPage } from "@/components/case-study"
import { MoltenInkTemplate } from "@/components/ui/molten-ink-template"
import { Phone3D } from "@/components/phone-3d"
import { asset, carol, slugOf, works } from "@/content/carol"

/** Hash routes work on GitHub Pages without server rules: "#/work/<slug>". */
const renamed: Record<string, string> = { nebula: "nevula", "paid-india": "paid-network-asia" }
const projectIn = (hash: string) => {
  const found = /^#\/work\/([^/?]+)/.exec(hash)?.[1]
  const slug = found && (renamed[found] ?? found)
  return slug ? works.findIndex((w) => slugOf(w.title) === slug) : -1
}

export default function App() {
  const [hash, setHash] = React.useState(window.location.hash)
  const index = projectIn(hash)
  const home = index < 0
  const homeScroll = React.useRef(0)
  const wasHome = React.useRef(home)
  // the loader only plays on the first view of the home page
  const navigated = React.useRef(false)

  React.useEffect(() => {
    window.history.scrollRestoration = "manual"
    const onHash = () => {
      const next = window.location.hash
      // remember where the visitor was on the home page before leaving it
      if (wasHome.current && projectIn(next) >= 0) homeScroll.current = window.scrollY
      setHash(next)
    }
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  React.useLayoutEffect(() => {
    const changedPage = wasHome.current !== home
    wasHome.current = home
    if (!home) {
      navigated.current = true
      window.scrollTo({ top: 0, behavior: "instant" })
    } else if (changedPage) {
      const target = hash.length > 1 ? document.getElementById(hash.slice(1)) : null
      if (target) target.scrollIntoView({ behavior: "instant" })
      else window.scrollTo({ top: homeScroll.current, behavior: "instant" })
    }
    document.title = home ? "Carol Agurcia · Senior UI/UX Designer" : works[index].title + " · Carol Agurcia"
    // only a change of page moves the scroll; anchors inside a page are native
  }, [home, index])

  if (home)
    return (
      <MoltenInkTemplate
        {...carol}
        skipLoader={navigated.current}
        heroSlot={<Phone3D model={asset("models/iphone.glb")} screen={asset("images/hero-screen.webp")} fallback={asset("images/hero.webp")} />}
      />
    )
  return <CaseStudyPage key={index} index={index} />
}
