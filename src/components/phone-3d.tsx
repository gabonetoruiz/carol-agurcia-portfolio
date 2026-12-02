import * as React from "react"

/**
 * A real-time 3D phone for the hero: drag it into any position, it keeps spinning
 * where you let go, and it turns a little as the page scrolls.
 *
 * The phone is a glTF model (see `model`). Its orientation is worked out from the
 * model itself (the screen faces front, the cameras sit at the top), it is scaled
 * to a real 6.9" phone, and its OLED material is given your `screen` picture.
 * Three.js and the model load on demand; until they are ready, or if WebGL is
 * missing, `fallback` (a flat picture) is shown instead.
 */

type Props = {
  /** URL of the .glb (meshopt + webp compressed is fine). */
  model: string
  /** What the phone's screen shows (about 0.46 wide for every 1 tall). */
  screen: string
  /** Flat picture shown while 3D loads, or when WebGL isn't available. */
  fallback: string
}

/** Height of the phone in scene units (millimetres). The camera is framed for it. */
const H = 163.4

export function Phone3D({ model, screen, fallback }: Props) {
  const hostRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = React.useState(false)
  const [touched, setTouched] = React.useState(false)

  React.useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current
    if (!host || !canvas) return
    let alive = true
    let dispose = () => {}

    ;(async () => {
      const THREE = await import("three")
      const { RoomEnvironment } = await import("three/addons/environments/RoomEnvironment.js")
      if (!alive) return

      let renderer: import("three").WebGLRenderer
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" })
      } catch {
        return // no WebGL: the flat picture stays
      }
      renderer.setClearColor(0x000000, 0)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.05

      const scene = new THREE.Scene()
      const pmrem = new THREE.PMREMGenerator(renderer)
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
      scene.environment = envTex
      const key = new THREE.DirectionalLight(0xffffff, 1.6)
      key.position.set(-120, 160, 220)
      const rim = new THREE.DirectionalLight(0xbfd4ff, 1.2)
      rim.position.set(180, 40, -160)
      scene.add(key, rim)

      const camera = new THREE.PerspectiveCamera(30, 1.2, 10, 2000)
      camera.position.set(0, 0, 381)

      // ---------- the model ----------
      const { GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js")
      const { MeshoptDecoder } = await import("three/addons/libs/meshopt_decoder.module.js")
      const gltfLoader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
      let gltf: import("three/addons/loaders/GLTFLoader.js").GLTF
      try {
        gltf = await gltfLoader.loadAsync(model)
      } catch {
        renderer.dispose()
        return // the flat picture stays
      }
      if (!alive) {
        renderer.dispose()
        return
      }
      const phone = new THREE.Group()
      const holder = new THREE.Group()
      const obj = gltf.scene
      obj.updateMatrixWorld(true)

      // work out which way is "up" and "front" from the model's own parts
      const named = (name: string) => {
        let found: import("three").Mesh | null = null
        obj.traverse((o) => {
          const m = o as import("three").Mesh
          const mt = m.isMesh ? (Array.isArray(m.material) ? m.material[0] : m.material) : null
          if (mt && mt.name === name && !found) found = m
        })
        return found as import("three").Mesh | null
      }
      const box = new THREE.Box3().setFromObject(obj)
      const extent = box.getSize(new THREE.Vector3())
      const center = box.getCenter(new THREE.Vector3())
      const dims = [extent.x, extent.y, extent.z]
      const long = dims.indexOf(Math.max(...dims))
      const short = dims.indexOf(Math.min(...dims))
      const unit = (i: number, sign: number) => new THREE.Vector3().setComponent(i, sign < 0 ? -1 : 1)
      const centreOf = (m: import("three").Mesh | null) => (m ? new THREE.Box3().setFromObject(m).getCenter(new THREE.Vector3()) : center.clone())
      const frontDir = unit(short, centreOf(named("OLED")).getComponent(short) - center.getComponent(short))
      const topDir = unit(long, centreOf(named("Camera Lens")).getComponent(long) - center.getComponent(long))
      const rightDir = new THREE.Vector3().crossVectors(topDir, frontDir)
      holder.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(rightDir, topDir, frontDir).transpose())
      holder.scale.setScalar(H / dims[long])
      obj.position.copy(center).negate()
      holder.add(obj)
      phone.add(holder)

      // the screen: swap the model's wallpaper for the picture we were given
      const tex = new THREE.TextureLoader().load(screen)
      tex.colorSpace = THREE.SRGBColorSpace
      tex.flipY = false
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
      const owned: { dispose: () => void }[] = [tex]
      obj.traverse((o) => {
        const m = o as import("three").Mesh
        if (!m.isMesh) return
        owned.push(m.geometry)
        const mts = Array.isArray(m.material) ? m.material : [m.material]
        for (const mt of mts) {
          owned.push(mt)
          // the model's cover glass is a 20% black film: it dulls the screen, so thin it out (keeps the reflections)
          if (mt.name === "Glass") mt.opacity = 0.06
          if (mt.name === "OLED") {
            const std = mt as import("three").MeshStandardMaterial
            // lit only by itself, like a real OLED; the glass layer above it dims it a little, so push it up
            std.map = null
            std.color.set(0x000000)
            std.emissiveMap = tex
            std.emissive.set(0xffffff)
            std.emissiveIntensity = 1
            std.toneMapped = false
            std.needsUpdate = true
          }
        }
      })
      scene.add(phone)

      // ---------- pose: scroll * intro * sway * the visitor's drag * resting angle ----------
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const E = new THREE.Euler()
      const qFrom = (x: number, y: number, z = 0) => new THREE.Quaternion().setFromEuler(E.set(x, y, z, "YXZ"))
      const qBase = qFrom(0.1, -0.38)
      const qUser = new THREE.Quaternion()
      const ax = new THREE.Vector3(1, 0, 0)
      const ay = new THREE.Vector3(0, 1, 0)
      const spin = (dx: number, dy: number) => {
        qUser.premultiply(new THREE.Quaternion().setFromAxisAngle(ay, dx)).premultiply(new THREE.Quaternion().setFromAxisAngle(ax, dy))
      }
      let vx = 0
      let vy = 0
      let dragging = false
      let lastX = 0
      let lastY = 0
      let lastT = 0
      let touchedFlag = false
      let scrollK = 0
      let skipIntro = false
      let introStart = -1
      let resetting = 0
      const reset = new THREE.Quaternion()

      const markTouched = () => {
        if (touchedFlag) return
        touchedFlag = true
        setTouched(true)
      }
      const down = (e: PointerEvent) => {
        dragging = true
        lastX = e.clientX
        lastY = e.clientY
        lastT = performance.now()
        vx = vy = 0
        resetting = 0
        canvas.setPointerCapture(e.pointerId)
        canvas.style.cursor = "grabbing"
        markTouched()
      }
      const move = (e: PointerEvent) => {
        if (!dragging) return
        const now = performance.now()
        const dt = Math.max(1, now - lastT) / 1000
        const dx = ((e.clientX - lastX) / canvas.clientHeight) * 4.2
        const dy = ((e.clientY - lastY) / canvas.clientHeight) * 4.2
        spin(dx, dy)
        vx = vx * 0.6 + (dx / dt) * 0.4
        vy = vy * 0.6 + (dy / dt) * 0.4
        lastX = e.clientX
        lastY = e.clientY
        lastT = now
      }
      const up = (e: PointerEvent) => {
        if (!dragging) return
        dragging = false
        canvas.style.cursor = "grab"
        if (performance.now() - lastT > 90) vx = vy = 0
        if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
      }
      const dbl = () => {
        reset.copy(qUser)
        resetting = 1
        vx = vy = 0
      }
      const key$ = (e: KeyboardEvent) => {
        const s = 0.16
        const m: Record<string, [number, number]> = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }
        if (e.key === "Home" || e.key === "Escape") return dbl()
        const d = m[e.key]
        if (!d) return
        e.preventDefault()
        markTouched()
        spin(d[0], d[1])
      }
      canvas.addEventListener("pointerdown", down)
      canvas.addEventListener("pointermove", move)
      canvas.addEventListener("pointerup", up)
      canvas.addEventListener("pointercancel", up)
      canvas.addEventListener("dblclick", dbl)
      canvas.addEventListener("keydown", key$)

      // a way to look at any angle while testing: ?p3d=yaw,pitch (degrees)
      if (import.meta.env.DEV) {
        const p = new URLSearchParams(location.search).get("p3d")
        if (p) {
          const [yw, pt] = p.split(",").map(Number)
          spin((yw * Math.PI) / 180, ((pt || 0) * Math.PI) / 180)
          touchedFlag = true
          skipIntro = true
        }
      }

      // ---------- size, visibility, loop ----------
      const size = () => {
        const w = Math.max(1, canvas.clientWidth)
        const h = Math.max(1, canvas.clientHeight)
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
        renderer.setSize(w, h, false)
        camera.aspect = w / h
        camera.updateProjectionMatrix()
      }
      size()
      const ro = new ResizeObserver(size)
      ro.observe(canvas)
      let visible = true
      const io = new IntersectionObserver((en) => (visible = en[0]?.isIntersecting ?? true), { rootMargin: "100px" })
      io.observe(host)

      const ease = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3)
      const qScroll = new THREE.Quaternion()
      const qIntro = new THREE.Quaternion()
      const qSway = new THREE.Quaternion()
      let raf = 0
      let last = performance.now()
      let shown = false
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame)
        const dt = Math.min(0.05, (now - last) / 1000)
        last = now
        if (!visible || document.hidden) return

        // inertia
        if (!dragging && (Math.abs(vx) > 0.02 || Math.abs(vy) > 0.02)) {
          spin(vx * dt, vy * dt)
          const f = Math.exp(-dt * 2.6)
          vx *= f
          vy *= f
        }
        // double-click / Home: glide back to the resting angle
        if (resetting > 0) {
          resetting = Math.max(0, resetting - dt * 1.4)
          qUser.slerp(new THREE.Quaternion(), 1 - Math.exp(-dt * 6))
          if (resetting === 0) qUser.identity()
        }
        // the intro spin starts when the page fades the phone in
        const parentOpacity = parseFloat(host.parentElement?.style.opacity || "1")
        if (introStart < 0 && parentOpacity > 0.05) introStart = now
        const k = reduce || skipIntro ? 1 : introStart < 0 ? 0 : ease((now - introStart) / 1900)
        qIntro.setFromAxisAngle(ay, (1 - k) * Math.PI * 1.15)

        // scroll
        const target = Math.min(1.3, window.scrollY / Math.max(1, window.innerHeight))
        scrollK += (target - scrollK) * (1 - Math.exp(-dt * 7))
        qScroll.setFromAxisAngle(ay, reduce ? 0 : scrollK * 1.05).multiply(qFrom(reduce ? 0 : -scrollK * 0.12, 0))

        // a little sway until the visitor takes over
        const sway = touchedFlag || reduce ? 0 : 1
        qSway.copy(qFrom(Math.sin(now / 1500) * 0.05 * sway, Math.sin(now / 1900) * 0.13 * sway))

        phone.quaternion.copy(qScroll).multiply(qIntro).multiply(qSway).multiply(qUser).multiply(qBase)
        renderer.render(scene, camera)
        if (!shown) {
          shown = true
          setReady(true)
        }
      }
      raf = requestAnimationFrame(frame)

      dispose = () => {
        cancelAnimationFrame(raf)
        ro.disconnect()
        io.disconnect()
        canvas.removeEventListener("pointerdown", down)
        canvas.removeEventListener("pointermove", move)
        canvas.removeEventListener("pointerup", up)
        canvas.removeEventListener("pointercancel", up)
        canvas.removeEventListener("dblclick", dbl)
        canvas.removeEventListener("keydown", key$)
        owned.forEach((o) => o.dispose())
        envTex.dispose()
        pmrem.dispose()
        renderer.dispose()
      }
    })()

    return () => {
      alive = false
      dispose()
    }
  }, [model, screen])

  return (
    <div ref={hostRef} className="p3d">
      <img className="p3d-fallback" src={fallback} alt="" width={558} height={880} style={{ opacity: ready ? 0 : 1 }} />
      <canvas
        ref={canvasRef}
        className="p3d-canvas"
        tabIndex={0}
        role="img"
        aria-label="Interactive 3D phone showing the Artistory app. Drag to rotate, or use the arrow keys."
        style={{ opacity: ready ? 1 : 0 }}
      />
      <span className="p3d-shadow" aria-hidden="true" />
      <span className="p3d-hint" aria-hidden="true" style={{ opacity: ready && !touched ? 1 : 0 }}>
        Drag to rotate
      </span>
    </div>
  )
}
