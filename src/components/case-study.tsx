import * as React from "react"
import { Logo } from "./logo"
import { INK_FRAG, inkLife, makeGl, paintText, uploadTex, useFonts } from "@/components/ui/molten-ink-template"
import { carol, slugOf, works } from "@/content/carol"
import { caseStudy } from "@/content/case-studies"
import "./case-study.css"

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)

/** Liquid ink that follows the pointer over `box`, turning the letters of `[data-ink]` to chrome. */
function useInk(box: React.RefObject<HTMLElement | null>, canvas: React.RefObject<HTMLCanvasElement | null>, color: number[]) {
  React.useEffect(() => {
    const host = box.current
    const cv = canvas.current
    if (!host || !cv || reduced()) return
    const g = makeGl(cv, INK_FRAG)
    if (!g) return
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 1
    let h = 1
    const paint = () => {
      const r = host.getBoundingClientRect()
      w = Math.max(1, Math.round(r.width))
      h = Math.max(1, Math.round(r.height))
      cv.width = Math.round(w * dpr)
      cv.height = Math.round(h * dpr)
      const mask = document.createElement("canvas")
      mask.width = cv.width
      mask.height = cv.height
      const x = mask.getContext("2d")
      if (!x) return
      host.querySelectorAll<HTMLElement>("[data-ink]").forEach((el) => paintText(x, el, r, dpr))
      uploadTex(g, mask)
    }
    paint()
    const ro = new ResizeObserver(paint)
    ro.observe(host)
    document.fonts?.addEventListener("loadingdone", paint)
    // the letters slide in: repaint once they have settled
    host.addEventListener("animationend", paint)

    const trail: { x: number; y: number; r: number; born: number }[] = []
    let last: { x: number; y: number } | null = null
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const p = { x: e.clientX - r.left, y: e.clientY - r.top }
      const from = last ?? p
      const d = Math.hypot(p.x - from.x, p.y - from.y)
      const steps = Math.max(1, Math.min(6, Math.ceil(d / 22)))
      for (let i = 1; i <= steps; i++) {
        const f = i / steps
        trail.push({ x: from.x + (p.x - from.x) * f, y: from.y + (p.y - from.y) * f, r: 24 + Math.min(1, d / 60) * 18, born: performance.now() / 1000 })
      }
      while (trail.length > 56) trail.shift()
      last = p
    }
    const onLeave = () => (last = null)
    host.addEventListener("pointermove", onMove, { passive: true })
    host.addEventListener("pointerleave", onLeave)

    const pts = new Float32Array(64 * 3)
    let raf = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      const now = performance.now() / 1000
      pts.fill(0)
      let n = 0
      for (let i = trail.length - 1; i >= 0; i--) {
        const b = trail[i]
        const k = inkLife(now - b.born, 0.4)
        if (k <= 0) {
          trail.splice(i, 1)
          continue
        }
        pts.set([b.x, b.y + (1 - k) * 18, b.r * Math.sqrt(k)], n++ * 3)
      }
      const gl = g.gl
      gl.viewport(0, 0, cv.width, cv.height)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(g.u("uRes"), cv.width, cv.height)
      gl.uniform1f(g.u("uDpr"), dpr)
      gl.uniform3fv(g.u("uPts"), pts)
      gl.uniform1i(g.u("uCount"), n)
      gl.uniform1f(g.u("uTime"), now)
      gl.uniform3f(g.u("uInk"), color[0], color[1], color[2])
      gl.uniform1i(g.u("uMode"), 0)
      gl.uniform1f(g.u("uHasTex"), g.tex ? 1 : 0)
      if (g.tex) {
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, g.tex)
        gl.uniform1i(g.u("uTex"), 0)
      }
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      document.fonts?.removeEventListener("loadingdone", paint)
      host.removeEventListener("animationend", paint)
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
    }
    // one colour per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** Reveals `[data-reveal]` as it enters, counts `[data-count]` up and writes scroll progress for CSS. */
function useScrollMotion(root: React.RefObject<HTMLDivElement | null>) {
  React.useEffect(() => {
    const el = root.current
    if (!el) return
    const still = reduced()
    const counters = new Set<number>()
    const count = (node: HTMLElement) => {
      const end = Number(node.dataset.count)
      const start = performance.now()
      const step = (now: number) => {
        const k = clamp01((now - start) / 1400)
        node.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))))
        if (k < 1) counters.add(requestAnimationFrame(step))
      }
      counters.add(requestAnimationFrame(step))
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          const node = e.target as HTMLElement
          node.classList.add("is-in")
          if (!still) node.querySelectorAll<HTMLElement>("[data-count]").forEach(count)
          io.unobserve(node)
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    )
    el.querySelectorAll("[data-reveal]").forEach((n) => io.observe(n))

    let raf = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      const vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      el.style.setProperty("--page", clamp01(window.scrollY / Math.max(1, max)).toFixed(4))
      el.querySelectorAll<HTMLElement>("[data-scroll]").forEach((n) => {
        const r = n.getBoundingClientRect()
        // 0 as it appears at the bottom, 1 once it has travelled most of the screen
        n.style.setProperty("--p", (still ? 1 : clamp01((vh - r.top) / (vh * 0.9))).toFixed(4))
      })
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      counters.forEach(cancelAnimationFrame)
      io.disconnect()
    }
  }, [root])
}

export function CaseStudyPage({ index }: { index: number }) {
  useFonts()
  const work = works[index]
  const next = works[(index + 1) % works.length]
  const data = caseStudy(slugOf(work.title))
  const root = React.useRef<HTMLDivElement>(null)
  const hero = React.useRef<HTMLElement>(null)
  const heroInk = React.useRef<HTMLCanvasElement>(null)
  const end = React.useRef<HTMLElement>(null)
  const endInk = React.useRef<HTMLCanvasElement>(null)
  useScrollMotion(root)
  useInk(hero, heroInk, [1, 0.306, 0.62])
  useInk(end, endInk, [1, 0.306, 0.62])
  const zoom = React.useRef<HTMLDialogElement>(null)
  const [zoomed, setZoomed] = React.useState<{ src: string; alt: string } | null>(null)
  React.useEffect(() => {
    if (zoomed) zoom.current?.showModal()
  }, [zoomed])

  return (
    <div ref={root} className="cs" style={{ "--tile": work.tile } as React.CSSProperties}>
      <div className="cs-wipe" aria-hidden="true" />
      <div className="cs-progress" aria-hidden="true" />

      <nav className="cs-nav" aria-label="Primary">
        <a className="cs-home" href="#/" aria-label={carol.fullName + ", home"}>
          <Logo />
        </a>
        <div>
          <a className="cs-pill" href="#mit-works">
            All work
          </a>
          <a className="cs-pill" href="#mit-contact">
            Contact
          </a>
        </div>
      </nav>

      <main>
        <header ref={hero} className="cs-hero">
          <p className="cs-kicker">
            {work.kind} · {work.year}
          </p>
          <h1 className="cs-title" aria-label={work.title}>
            {work.title.split(" ").map((word, i) => (
              <span key={i} className="cs-word" aria-hidden="true">
                <span data-ink="" style={{ animationDelay: 0.35 + i * 0.12 + "s" }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <p className="cs-summary">{data.summary}</p>
          <dl className="cs-facts">
            {data.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
          <canvas ref={heroInk} className="cs-ink" aria-hidden="true" />
        </header>

        <section className="cs-cover" data-scroll="" aria-label="Cover">
          <div>
            <b aria-hidden="true">{work.title}</b>
            <img src={work.image} alt="" width={640} height={640} />
          </div>
        </section>

        <section className="cs-section" data-reveal="">
          <p className="cs-kicker">Overview</p>
          <p className="cs-statement">
            {data.overview.map((line, i) => (
              <span key={i}>
                <i style={{ transitionDelay: i * 0.08 + "s" }}>{line}</i>
              </span>
            ))}
          </p>
        </section>

        <section className="cs-section">
          <p className="cs-kicker">The challenge</p>
          <ol className="cs-list">
            {data.challenge.map((c, i) => (
              <li key={c.title} data-reveal="">
                <span>0{i + 1}</span>
                <h2>{c.title}</h2>
                <p>{c.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="cs-stats" data-reveal="" aria-label="Research highlights">
          {data.stats.map((s) => (
            <p key={s.label}>
              <b>
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </b>
              <small>{s.label}</small>
            </p>
          ))}
        </section>

        <section className="cs-section">
          <p className="cs-kicker">Process</p>
          <div className="cs-stack" style={{ "--n": data.process.length } as React.CSSProperties}>
            {data.process.map((p, i) => (
              <article key={p.step} style={{ "--i": i } as React.CSSProperties}>
                <span>{p.step}</span>
                <h2>{p.title}</h2>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="cs-section">
          <p className="cs-kicker">Final design</p>
          <div className="cs-screens">
            {data.screens.map((s, i) => (
              <figure key={s.title} data-reveal="" style={{ "--i": i } as React.CSSProperties}>
                <button type="button" className="cs-shot" data-scroll="" aria-label={"Enlarge " + s.title} onClick={() => setZoomed({ src: s.image, alt: work.title + ": " + s.title })}>
                  <img src={s.image} alt={work.title + ": " + s.title} loading="lazy" />
                </button>
                <figcaption>
                  <b>{s.title}</b>
                  {s.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <blockquote className="cs-quote" data-reveal="">
          <p>“{data.quote.text}”</p>
          <cite>{data.quote.by}</cite>
        </blockquote>
      </main>

      {/* any click closes it; Esc is native */}
      <dialog ref={zoom} className="cs-zoom" aria-label={zoomed?.alt} onClose={() => setZoomed(null)} onClick={() => zoom.current?.close()}>
        {zoomed && <img src={zoomed.src} alt={zoomed.alt} />}
        <button type="button" className="cs-pill">
          Close
        </button>
      </dialog>

      <footer ref={end} className="cs-next" data-scroll="">
        <a href={next.href}>
          <small>Next project</small>
          <span className="cs-next-title" data-ink="">
            {next.title}
          </span>
        </a>
        <p>
          <a href={"mailto:" + carol.email}>{carol.email}</a>
          <a href="#mit-works">Back to all work</a>
        </p>
        <canvas ref={endInk} className="cs-ink" aria-hidden="true" />
      </footer>
    </div>
  )
}
