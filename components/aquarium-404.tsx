"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { Volume2, VolumeX } from "lucide-react"
import { DT, SPACING, Shake, World, clamp, type Body } from "@/components/aquarium/physics"
import { LOGOS } from "@/components/aquarium/logos"

type Palette = {
  skyTop: string
  skyBottom: string
  glow: string
  water: [number, string][]
  floor: [string, string]
  weed: string
  digit: [string, string, string]
  drop: string
  edge: string
}

const LIGHT: Palette = {
  skyTop: "#fafafa",
  skyBottom: "#ebe6fb",
  glow: "rgba(109,40,217,0.13)",
  water: [
    [0, "rgba(167,160,255,0.40)"],
    [0.4, "rgba(99,102,241,0.52)"],
    [1, "rgba(49,46,129,0.84)"],
  ],
  floor: ["#ddd6fe", "#a78bfa"],
  weed: "#818cf8",
  digit: ["#9061f9", "#6d28d9", "#4c1d95"],
  drop: "rgba(99,102,241,0.8)",
  edge: "255,255,255",
}

const DARK: Palette = {
  skyTop: "#0f0f0f",
  skyBottom: "#1a1633",
  glow: "rgba(124,58,237,0.20)",
  water: [
    [0, "rgba(129,140,248,0.30)"],
    [0.4, "rgba(99,102,241,0.42)"],
    [1, "rgba(30,27,100,0.86)"],
  ],
  floor: ["#4338ca", "#1e1b4b"],
  weed: "#6366f1",
  digit: ["#e0d7ff", "#a78bfa", "#7c3aed"],
  drop: "rgba(199,210,254,0.9)",
  edge: "255,255,255",
}

type Sprite = { img: HTMLCanvasElement; w: number; h: number; gw: number; gh: number }
type DeviceMotionCtor = typeof DeviceMotionEvent & { requestPermission?: () => Promise<"granted" | "denied"> }

function createAudio() {
  let ctx: AudioContext | null = null
  let master: GainNode | null = null
  let noise: AudioBuffer | null = null
  let enabled = false
  let lastSplash = 0
  let lastBubble = 0

  const setup = () => {
    if (ctx) return
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!Ctor) return
    ctx = new Ctor()
    const comp = ctx.createDynamicsCompressor()
    master = ctx.createGain()
    master.gain.value = 0.55
    master.connect(comp)
    comp.connect(ctx.destination)
    noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.5), ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }

  return {
    setEnabled(on: boolean) {
      enabled = on
      if (on) {
        setup()
        void ctx?.resume()
      }
    },
    plouf(strength: number) {
      if (!enabled || !ctx || !master || !noise) return
      const t = ctx.currentTime
      if (t - lastSplash < 0.09) return
      lastSplash = t
      const s = clamp(strength, 0.1, 1)
      const src = ctx.createBufferSource()
      src.buffer = noise
      const lp = ctx.createBiquadFilter()
      lp.type = "lowpass"
      lp.frequency.setValueAtTime(1600 * (0.5 + s), t)
      lp.frequency.exponentialRampToValueAtTime(260, t + 0.32)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.38 * s, t + 0.02)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36)
      src.connect(lp).connect(g).connect(master)
      src.start(t)
      src.stop(t + 0.4)
      const o = ctx.createOscillator()
      o.type = "sine"
      o.frequency.setValueAtTime(420 + 160 * s, t)
      o.frequency.exponentialRampToValueAtTime(110, t + 0.2)
      const og = ctx.createGain()
      og.gain.setValueAtTime(0.0001, t)
      og.gain.exponentialRampToValueAtTime(0.3 * s, t + 0.015)
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.24)
      o.connect(og).connect(master)
      o.start(t)
      o.stop(t + 0.26)
    },
    click() {
      if (!enabled || !ctx || !master || !noise) return
      const t = ctx.currentTime
      const src = ctx.createBufferSource()
      src.buffer = noise
      const hp = ctx.createBiquadFilter()
      hp.type = "bandpass"
      hp.frequency.value = 2600
      hp.Q.value = 0.9
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.002)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03)
      src.connect(hp).connect(g).connect(master)
      src.start(t)
      src.stop(t + 0.04)
      const o = ctx.createOscillator()
      o.type = "triangle"
      o.frequency.setValueAtTime(190, t)
      o.frequency.exponentialRampToValueAtTime(110, t + 0.035)
      const og = ctx.createGain()
      og.gain.setValueAtTime(0.0001, t)
      og.gain.exponentialRampToValueAtTime(0.12, t + 0.003)
      og.gain.exponentialRampToValueAtTime(0.0001, t + 0.045)
      o.connect(og).connect(master)
      o.start(t)
      o.stop(t + 0.06)
    },
    chime() {
      if (!enabled || !ctx || !master) return
      const t = ctx.currentTime
      for (const [i, f] of [660, 990].entries()) {
        const o = ctx.createOscillator()
        o.type = "sine"
        o.frequency.value = f
        const g = ctx.createGain()
        const t0 = t + i * 0.11
        g.gain.setValueAtTime(0.0001, t0)
        g.gain.exponentialRampToValueAtTime(0.13, t0 + 0.012)
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32)
        o.connect(g).connect(master)
        o.start(t0)
        o.stop(t0 + 0.34)
      }
    },
    bubble() {
      if (!enabled || !ctx || !master) return
      const t = ctx.currentTime
      if (t - lastBubble < 0.07) return
      lastBubble = t
      const o = ctx.createOscillator()
      o.type = "sine"
      const f = 380 + Math.random() * 520
      o.frequency.setValueAtTime(f, t)
      o.frequency.exponentialRampToValueAtTime(f * 2.3, t + 0.07)
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.07, t + 0.01)
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1)
      o.connect(g).connect(master)
      o.start(t)
      o.stop(t + 0.12)
    },
  }
}

const SHORTCUTS = [
  { href: "/realisations", label: "Réalisations" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
]

// as="div" quand la page est déjà dans un <main> (démo dans /ressources)
export function Aquarium404({ as: Root = "main", note }: { as?: "main" | "div"; note?: string } = {}) {
  const wrapRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const termRef = useRef<HTMLSpanElement>(null)
  const cursorRef = useRef<HTMLSpanElement>(null)
  const linksRef = useRef<HTMLDivElement>(null)
  const motionBtnRef = useRef<HTMLButtonElement>(null)
  const audioRef = useRef<ReturnType<typeof createAudio> | null>(null)
  const [sound, setSound] = useState(false)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const motionBtn = motionBtnRef.current
    const ctx = canvas?.getContext("2d")
    if (!wrap || !canvas || !ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const audio = createAudio()
    audioRef.current = audio
    const world = new World()
    const shake = new Shake()
    world.events = {
      onSplash: (s) => audio.plouf(s),
      onPop: () => audio.bubble(),
      onScatter: () => {
        disturbed = true
      },
    }

    let W = 0
    let H = 0
    let dpr = 1
    let D = 200
    let family = "system-ui"
    let ready = false
    let cancelled = false
    let raf = 0
    let palette = LIGHT
    let sprites: Record<string, Sprite> = {}
    let skyGrad: CanvasGradient
    let glowGrad: CanvasGradient
    let waterGrad: CanvasGradient
    let rayGrad: CanvasGradient
    let floorGrad: CanvasGradient
    let weeds: { x: number; h: number; ph: number; w: number }[] = []
    let pebbles: { x: number; y: number; r: number }[] = []
    let held: Body | null = null
    let history: { x: number; y: number; t: number }[] = []
    let lastPointer = { x: 0, y: 0 }
    let motionOn = false
    let lastMotion = 0
    let lastMotionTs = 0
    let mono = "ui-monospace, monospace"
    let disturbed = false
    let alignHold = 0
    const ptr = world.pointer
    const FISH_GLYPHS = ["</>", "{ }", "=>", ";", "#", "()", "[]", "&&"]
    const FISH_COLORS = ["rgba(237,233,254,0.85)", "rgba(199,210,254,0.85)", "rgba(221,214,254,0.78)"]
    let plankton: { x: number; y: number; ph: number; l: number; r: number }[] = []
    const glow = document.createElement("canvas")
    glow.width = 48
    glow.height = 48
    const gc = glow.getContext("2d")
    if (gc) {
      const g = gc.createRadialGradient(24, 24, 0, 24, 24, 24)
      g.addColorStop(0, "rgba(236,242,255,1)")
      g.addColorStop(0.25, "rgba(165,180,252,0.55)")
      g.addColorStop(1, "rgba(129,140,248,0)")
      gc.fillStyle = g
      gc.fillRect(0, 0, 48, 48)
    }
    // Safari iOS donne le capteur dans le sens inverse d'Android. Ne pas détecter par requestPermission :
    // Chrome Android l'expose aussi (vu sur un CPH2415, Chrome 159), le sens partait à l'envers.
    const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    const motionSign = isIOS ? -1 : 1


    function buildSprites() {
      const dark = palette === DARK
      sprites = {}
      const sctx = document.createElement("canvas").getContext("2d")
      if (!sctx) return
      for (const ch of ["4", "0"]) {
        sctx.font = `700 100px ${family}`
        const m0 = sctx.measureText(ch)
        const S = (D / (m0.actualBoundingBoxAscent + m0.actualBoundingBoxDescent)) * 100
        sctx.font = `700 ${S}px ${family}`
        const m = sctx.measureText(ch)
        const gw = m.actualBoundingBoxLeft + m.actualBoundingBoxRight
        const gh = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent
        const pad = S * 0.08
        const w = gw + pad * 2
        const h = gh + pad * 2
        const img = document.createElement("canvas")
        img.width = Math.ceil(w * dpr)
        img.height = Math.ceil(h * dpr)
        const c = img.getContext("2d")
        if (!c) continue
        c.scale(dpr, dpr)
        c.font = `700 ${S}px ${family}`
        c.textBaseline = "alphabetic"
        c.lineJoin = "round"
        const tx = pad + m.actualBoundingBoxLeft
        const ty = pad + m.actualBoundingBoxAscent
        const g = c.createLinearGradient(0, pad, 0, pad + gh)
        g.addColorStop(0, palette.digit[0])
        g.addColorStop(0.55, palette.digit[1])
        g.addColorStop(1, palette.digit[2])
        c.fillStyle = g
        c.strokeStyle = palette.digit[1]
        c.lineWidth = S * 0.05
        c.strokeText(ch, tx, ty)
        c.fillText(ch, tx, ty)
        c.globalCompositeOperation = "source-atop"
        const gloss = c.createLinearGradient(0, pad, 0, pad + gh * 0.5)
        gloss.addColorStop(0, `rgba(255,255,255,${dark ? 0.16 : 0.2})`)
        gloss.addColorStop(1, "rgba(255,255,255,0)")
        c.fillStyle = gloss
        c.fillRect(0, 0, w, h)
        const sheen = c.createRadialGradient(w * 0.3, h * 0.2, 0, w * 0.3, h * 0.2, h * 0.55)
        sheen.addColorStop(0, "rgba(255,255,255,0.16)")
        sheen.addColorStop(1, "rgba(255,255,255,0)")
        c.fillStyle = sheen
        c.fillRect(0, 0, w, h)
        const shade = c.createLinearGradient(0, pad + gh * 0.65, 0, pad + gh)
        shade.addColorStop(0, "rgba(20,10,60,0)")
        shade.addColorStop(1, `rgba(20,10,60,${dark ? 0.28 : 0.22})`)
        c.fillStyle = shade
        c.fillRect(0, 0, w, h)
        c.strokeStyle = "rgba(255,255,255,0.24)"
        c.lineWidth = 1.8
        c.strokeText(ch, tx, ty)
        c.globalCompositeOperation = "source-over"
        sprites[ch] = { img, w, h, gw, gh }
      }
      const ld = Math.max(34, D * 0.26)
      const pad = 6
      for (const lg of LOGOS) {
        const size = ld + pad * 2
        const img = document.createElement("canvas")
        img.width = Math.ceil(size * dpr)
        img.height = Math.ceil(size * dpr)
        const c = img.getContext("2d")
        if (!c) continue
        c.scale(dpr, dpr)
        const cx = size / 2
        const R = ld / 2
        c.save()
        c.shadowColor = dark ? "rgba(10,5,40,0.45)" : "rgba(49,46,129,0.32)"
        c.shadowBlur = 7
        c.shadowOffsetY = 2.5
        c.fillStyle = dark ? "rgba(255,255,255,0.86)" : "rgba(255,255,255,0.9)"
        c.beginPath()
        c.arc(cx, cx, R, 0, 6.2832)
        c.fill()
        c.restore()
        const body = c.createLinearGradient(0, cx - R, 0, cx + R)
        body.addColorStop(0, "rgba(255,255,255,0.35)")
        body.addColorStop(1, "rgba(199,194,250,0.28)")
        c.fillStyle = body
        c.beginPath()
        c.arc(cx, cx, R, 0, 6.2832)
        c.fill()
        const k = (ld * 0.52) / 24
        c.save()
        c.translate(cx - 12 * k, cx - 12 * k)
        c.scale(k, k)
        c.fillStyle = lg.color
        c.fill(new Path2D(lg.path))
        c.restore()
        c.save()
        c.beginPath()
        c.arc(cx, cx, R, 0, 6.2832)
        c.clip()
        const gl = c.createLinearGradient(cx - R * 0.6, cx - R, cx + R * 0.2, cx + R * 0.1)
        gl.addColorStop(0, "rgba(255,255,255,0.75)")
        gl.addColorStop(0.5, "rgba(255,255,255,0.12)")
        gl.addColorStop(1, "rgba(255,255,255,0)")
        c.fillStyle = gl
        c.beginPath()
        c.ellipse(cx - R * 0.12, cx - R * 0.5, R * 0.78, R * 0.42, -0.35, 0, 6.2832)
        c.fill()
        c.restore()
        c.lineWidth = 1.2
        c.strokeStyle = "rgba(255,255,255,0.95)"
        c.beginPath()
        c.arc(cx, cx, R - 0.6, 0, 6.2832)
        c.stroke()
        c.lineWidth = 1
        c.strokeStyle = "rgba(109,40,217,0.2)"
        c.beginPath()
        c.arc(cx, cx, R - 2.2, 0, 6.2832)
        c.stroke()
        sprites[lg.id] = { img, w: size, h: size, gw: ld, gh: ld }
      }
      for (const b of world.bodies) applyDims(b)
    }

    function applyDims(b: Body) {
      const s = sprites[b.ch]
      if (!s) return
      if (b.kind === "logo") {
        b.hw = s.gw / 2
        b.hh = s.gw / 2
        b.rr = s.gw / 2
        return
      }
      // la boîte couvre aussi le contour, sinon le chiffre dépasse du bord de l'écran
      b.hw = s.gw / 2 + (s.w - s.gw) * 0.25
      b.hh = (s.gh / 2) * 0.97
      b.rr = s.gh * 0.47
    }

    function buildScene() {
      palette = document.documentElement.classList.contains("dark") ? DARK : LIGHT
      D = clamp(Math.min(H * 0.36, (W - 40) / 3.3), 90, 330)
      const level = world.water.level
      skyGrad = ctx!.createLinearGradient(0, 0, 0, level)
      skyGrad.addColorStop(0, palette.skyTop)
      skyGrad.addColorStop(1, palette.skyBottom)
      glowGrad = ctx!.createRadialGradient(W / 2, level * 0.3, 0, W / 2, level * 0.3, Math.max(W, H) * 0.55)
      glowGrad.addColorStop(0, palette.glow)
      glowGrad.addColorStop(1, "rgba(0,0,0,0)")
      waterGrad = ctx!.createLinearGradient(0, level - 70, 0, H)
      for (const [o, c] of palette.water) waterGrad.addColorStop(o, c)
      rayGrad = ctx!.createLinearGradient(0, level, 0, H)
      rayGrad.addColorStop(0, "rgba(255,255,255,0.16)")
      rayGrad.addColorStop(1, "rgba(255,255,255,0)")
      floorGrad = ctx!.createLinearGradient(0, world.floorY - 10, 0, H)
      floorGrad.addColorStop(0, palette.floor[0])
      floorGrad.addColorStop(1, palette.floor[1])
      const fs = H / 900
      weeds = [0.03, 0.065, 0.1, 0.9, 0.935, 0.97].map((f, i) => ({
        x: W * f,
        h: (90 + ((i * 53) % 80)) * clamp(fs, 0.6, 1.2),
        ph: i * 1.9,
        w: 7 + (i % 3) * 2,
      }))
      pebbles = Array.from({ length: Math.round(W / 70) }, (_, i) => ({
        x: (i * 137.5) % W,
        y: world.floorY + 6 + ((i * 29) % Math.max(10, H - world.floorY - 14)),
        r: 3 + ((i * 7) % 6),
      }))
      plankton = Array.from({ length: Math.round(clamp(W / 14, 40, 110)) }, (_, i) => ({
        x: ((i * 211.7) % W) + 3,
        y: level + 24 + ((i * 97.3) % Math.max(20, world.floorY - level - 40)),
        ph: i * 1.7,
        l: 0,
        r: 7 + (i % 4) * 2.5,
      }))
      if (ready) buildSprites()
    }

    function initBodies() {
      world.bodies = []
      const chars = ["4", "0", "4"]
      const spacing = D * 0.86
      chars.forEach((ch, i) => {
        const x = W / 2 + (i - 1) * spacing
        const b: Body = {
          ch,
          x,
          y: 0,
          vx: 0,
          vy: 0,
          a: 0,
          w: 0,
          hw: 10,
          hh: 10,
          rr: 10,
          held: false,
          wet: false,
          kind: "digit",
          buoy: 1.8,
          up: 1,
          ph: 0,
          delay: 0,
          home: 0,
          tx: 0,
          ty: 0,
        }
        applyDims(b)
        if (reduced) {
          b.a = [-0.07, 0.04, 0.09][i]
          b.y = world.water.level + b.hh * 0.12
        } else {
          b.y = -b.hh - 60 - i * D * 0.9
          b.vx = (Math.random() - 0.5) * 160 + (i - 1) * 40
          b.a = (Math.random() - 0.5) * 0.5
          b.w = (Math.random() - 0.5) * 1.2
        }
        world.bodies.push(b)
      })
      const mobileSet = ["wordpress", "nextjs", "php", "laravel", "react", "claude", "tailwind"]
      const logos = LOGOS.filter((l) => W >= 600 || mobileSet.includes(l.id))
      const light = ["wordpress", "nextjs", "react", "tailwind", "typescript", "claude"]
      let rowIdx = 0
      let sideIdx = 0
      logos.forEach((lg, k) => {
        const isLight = light.includes(lg.id)
        const b: Body = {
          ch: lg.id,
          x: W * (0.1 + 0.8 * (((k * 0.618) % 1) + 0.02)),
          y: 0,
          vx: 0,
          vy: 0,
          a: 0,
          w: 0,
          hw: 10,
          hh: 10,
          rr: 10,
          held: false,
          wet: false,
          kind: "logo",
          buoy: isLight ? 2.6 : 1.12,
          up: 0.3,
          ph: k * 1.3,
          delay: 0,
          home: 0,
          tx: 0,
          ty: 0,
        }
        applyDims(b)
        if (reduced) {
          const wide = W >= 900
          if (isLight && wide) {
            const left = sideIdx % 2 === 0
            const n = Math.floor(sideIdx / 2)
            b.x = left ? 54 + n * (b.rr * 2 + 18) : W - 54 - n * (b.rr * 2 + 18)
            b.y = world.water.level + b.rr * 0.1
            sideIdx++
          } else {
            const slots = wide ? 5 : logos.length
            const n = wide ? rowIdx : k
            b.x = W * (0.08 + (0.84 * (n + 0.5)) / slots)
            b.y = world.water.level + D * 0.66 + (n % 2) * b.rr * 0.5
            rowIdx++
          }
          b.a = ((k * 37) % 20) / 100 - 0.1
          b.home = b.x
        } else {
          b.y = -b.rr - 30
          b.home = W * (0.06 + (0.88 * (k + 0.5)) / logos.length)
          b.x = b.home + (Math.random() - 0.5) * 80
          b.delay = 1.3 + k * 0.5
          b.vx = (Math.random() - 0.5) * 120
          b.w = (Math.random() - 0.5) * 3
        }
        world.bodies.push(b)
      })
      world.initFish(FISH_GLYPHS.slice(0, W < 600 ? 6 : 8), W < 600 ? 15 : 19)
    }

    function resize() {
      const rect = wrap!.getBoundingClientRect()
      const nw = Math.max(1, Math.round(rect.width))
      const nh = Math.max(1, Math.round(rect.height))
      const ndpr = Math.min(2, window.devicePixelRatio || 1)
      if (nw === W && nh === H && ndpr === dpr) return
      const ox = W
      const oy = H
      W = nw
      H = nh
      dpr = ndpr
      canvas!.width = Math.round(W * dpr)
      canvas!.height = Math.round(H * dpr)
      world.resize(W, H)
      world.water.updateSurface(0)
      if (ox > 0 && oy > 0) {
        for (const b of world.bodies) {
          b.x = (b.x / ox) * W
          b.y = (b.y / oy) * H
        }
        for (const f of world.fish) {
          f.x = (f.x / ox) * W
          f.y = (f.y / oy) * H
        }
      }
      buildScene()
      if (reduced && ready) {
        initBodies()
        drawFrame(0)
      }
    }

    function drawBodies(c: CanvasRenderingContext2D) {
      for (const b of world.bodies) {
        const s = sprites[b.ch]
        if (!s || b.delay > 0) continue
        c.save()
        c.translate(b.x, b.y)
        c.rotate(b.a)
        c.drawImage(s.img, -s.w / 2, -s.h / 2, s.w, s.h)
        c.restore()
      }
    }

    function drawFrame(t: number) {
      const c = ctx!
      const surf = world.water.surf
      const n = world.water.n
      c.setTransform(dpr, 0, 0, dpr, 0, 0)
      c.fillStyle = skyGrad
      c.fillRect(0, 0, W, H)
      c.fillStyle = glowGrad
      c.fillRect(0, 0, W, H)

      // Fond de l'eau : il suit la surface, sinon une bande reste à l'ancien niveau quand le téléphone penche
      const surfPath = new Path2D()
      surfPath.moveTo(0, surf[0])
      for (let i = 1; i < n; i++) surfPath.lineTo(i * SPACING, surf[i])
      const body = new Path2D(surfPath)
      body.lineTo((n - 1) * SPACING, H)
      body.lineTo(0, H)
      body.closePath()
      c.fillStyle = palette.floor[1]
      c.fill(body)

      c.lineCap = "round"
      c.strokeStyle = palette.weed
      for (const wd of weeds) {
        const sway = Math.sin(t * 0.9 + wd.ph) * 13 + clamp(world.gx * 0.02, -50, 50)
        c.lineWidth = wd.w
        c.globalAlpha = 0.85
        c.beginPath()
        c.moveTo(wd.x, world.floorY + 6)
        c.bezierCurveTo(wd.x + sway * 0.15, world.floorY - wd.h * 0.35, wd.x + sway * 0.8, world.floorY - wd.h * 0.7, wd.x + sway, world.floorY - wd.h)
        c.stroke()
      }
      c.globalAlpha = 1

      c.fillStyle = floorGrad
      c.beginPath()
      c.moveTo(0, H)
      for (let x = 0; x <= W + 12; x += 12) {
        c.lineTo(x, world.floorY - 2 + Math.sin(x * 0.012) * 5 + Math.sin(x * 0.041 + 1) * 3)
      }
      c.lineTo(W + 12, H)
      c.closePath()
      c.fill()
      c.fillStyle = "rgba(255,255,255,0.16)"
      for (const p of pebbles) {
        c.beginPath()
        c.ellipse(p.x, p.y, p.r * 1.3, p.r, 0, 0, 6.2832)
        c.fill()
      }

      drawBodies(c)

      // Eau : le corps passe sous la teinte, la partie immergée est voilée
      c.fillStyle = waterGrad
      c.fill(body)
      c.globalAlpha = 0.3
      drawBodies(c)
      c.globalAlpha = 1

      c.fillStyle = rayGrad
      for (let i = 0; i < 5; i++) {
        const x0 = W * (0.1 + i * 0.2) + Math.sin(t * 0.25 + i * 1.7) * 45
        const tw = 26 + (i % 3) * 16
        const slant = Math.sin(t * 0.18 + i) * 40 + 90
        const y0 = world.water.at(x0)
        c.globalAlpha = 0.55 + 0.45 * Math.sin(t * 0.5 + i * 2.1) ** 2
        c.beginPath()
        c.moveTo(x0, y0)
        c.lineTo(x0 + tw, world.water.at(x0 + tw))
        c.lineTo(x0 + tw * 2.6 + slant, H)
        c.lineTo(x0 + slant - tw * 0.4, H)
        c.closePath()
        c.fill()
      }
      c.globalAlpha = 1

      c.textAlign = "center"
      c.textBaseline = "middle"
      for (const f of world.fish) {
        c.font = `600 ${f.s}px ${mono}`
        c.fillStyle = FISH_COLORS[f.c]
        const ang = clamp(Math.atan2(f.vy, Math.abs(f.vx) + 40), -0.5, 0.5) * 0.6
        c.save()
        c.translate(f.x, f.y)
        c.rotate(ang)
        c.fillText(f.g, 0, 0)
        c.globalAlpha = 0.22
        c.fillText(f.g, -f.vx * 0.07, -f.vy * 0.07)
        c.globalAlpha = 0.1
        c.fillText(f.g, -f.vx * 0.14, -f.vy * 0.14)
        c.restore()
      }
      c.globalAlpha = 1

      c.lineJoin = "round"
      for (const b of world.bubbles) {
        c.lineWidth = 1
        c.strokeStyle = "rgba(255,255,255,0.55)"
        c.fillStyle = "rgba(255,255,255,0.1)"
        c.beginPath()
        c.arc(b.x, b.y, b.r, 0, 6.2832)
        c.fill()
        c.stroke()
        if (b.r > 2.4) {
          c.fillStyle = "rgba(255,255,255,0.7)"
          c.beginPath()
          c.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.22, 0, 6.2832)
          c.fill()
        }
      }

      c.strokeStyle = "rgba(255,255,255,0.14)"
      c.lineWidth = 9
      c.stroke(surfPath)
      c.strokeStyle = "rgba(255,255,255,0.8)"
      c.lineWidth = 2
      c.stroke(surfPath)
      c.save()
      c.translate(0, 6)
      c.strokeStyle = "rgba(255,255,255,0.18)"
      c.lineWidth = 1.5
      c.stroke(surfPath)
      c.restore()

      c.fillStyle = palette.drop
      for (const d of world.drops) {
        c.beginPath()
        c.arc(d.x, d.y, d.r, 0, 6.2832)
        c.fill()
      }
      c.fillStyle = "rgba(255,255,255,0.8)"
      for (const d of world.drops) {
        if (d.r < 2.2) continue
        c.beginPath()
        c.arc(d.x - d.r * 0.3, d.y - d.r * 0.3, d.r * 0.3, 0, 6.2832)
        c.fill()
      }

      if (palette === DARK && !reduced) {
        c.globalCompositeOperation = "lighter"
        for (const q of plankton) {
          if (q.l < 0.02) continue
          const qx = q.x + Math.sin(t * 0.3 + q.ph) * 12
          const qy = q.y + Math.cos(t * 0.25 + q.ph * 1.3) * 10
          const a = q.l * (0.7 + 0.3 * Math.sin(t * 3 + q.ph))
          const r = q.r * (0.6 + 0.6 * q.l)
          c.globalAlpha = Math.min(1, a)
          c.drawImage(glow, qx - r, qy - r, r * 2, r * 2)
        }
        c.globalAlpha = 1
        c.globalCompositeOperation = "source-over"
      }

      const eg = c.createLinearGradient(0, 0, 18, 0)
      eg.addColorStop(0, `rgba(${palette.edge},0.12)`)
      eg.addColorStop(1, `rgba(${palette.edge},0)`)
      c.fillStyle = eg
      c.fillRect(0, world.water.at(0) - 4, 18, H)
      c.save()
      c.translate(W, 0)
      c.scale(-1, 1)
      c.fillRect(0, world.water.at(W) - 4, 18, H)
      c.restore()
    }

    let last = 0
    let acc = 0
    function frame(now: number) {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (dt <= 0.0005) return
      shake.fromWindow(window.screenX, window.screenY, dt)
      if (motionOn && now - lastMotion > 150) shake.relax(dt)
      world.setGravity(shake.gx, shake.gy, shake.tilt, shake.slope)
      acc += dt
      while (acc >= DT) {
        world.step(DT)
        acc -= DT
      }
      world.water.updateSurface(now / 1000)
      updateLife(now / 1000, dt)
      drawFrame(now / 1000)
    }

    function updateLife(t: number, dt: number) {
      if (palette === DARK) {
        const inWater = ptr.on && ptr.y > world.water.at(ptr.x)
        for (const q of plankton) {
          let target = 0
          if (inWater) {
            const qx = q.x + Math.sin(t * 0.3 + q.ph) * 12
            const qy = q.y + Math.cos(t * 0.25 + q.ph * 1.3) * 10
            const d = Math.hypot(qx - ptr.x, qy - ptr.y)
            if (d < 160) target = 1 - d / 160
          }
          q.l = Math.max(q.l - dt / 1.2, target)
        }
      }
      const bs = world.bodies.filter((b) => b.kind === "digit").sort((a, b) => a.x - b.x)
      const ok =
        bs.length === 3 &&
        bs.map((b) => b.ch).join("") === "404" &&
        bs.every((b) => !b.held && Math.abs(Math.sin(b.a)) < 0.3 && Math.abs(b.y - bs[0].y) < D * 0.35 && Math.hypot(b.vx, b.vy) < 70)
      alignHold = ok ? alignHold + dt : 0
      if (disturbed && alignHold > 0.9) {
        disturbed = false
        audio.chime()
      }
    }

    function start() {
      cancelAnimationFrame(raf)
      last = performance.now()
      acc = 0
      raf = requestAnimationFrame(frame)
    }

    const onVisibility = () => {
      if (reduced || !ready) return
      if (document.hidden) cancelAnimationFrame(raf)
      else start()
    }

    // Souris et doigt
    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const hit = (x: number, y: number) => {
      for (let i = world.bodies.length - 1; i >= 0; i--) {
        const b = world.bodies[i]
        if (b.delay > 0) continue
        const dx = x - b.x
        const dy = y - b.y
        if (b.kind === "logo") {
          if (Math.hypot(dx, dy) < b.rr * 1.2) return b
          continue
        }
        const cs = Math.cos(-b.a)
        const sn = Math.sin(-b.a)
        const lx = dx * cs - dy * sn
        const ly = dx * sn + dy * cs
        if (Math.abs(lx) < b.hw * 1.12 && Math.abs(ly) < b.hh * 1.05) return b
      }
      return null
    }
    let grab = { x: 0, y: 0 }
    const onDown = (e: PointerEvent) => {
      if (reduced) return
      const p = local(e)
      const b = hit(p.x, p.y)
      ptr.x = p.x
      ptr.y = p.y
      ptr.on = true
      lastPointer = p
      if (b) {
        held = b
        b.held = true
        grab = { x: p.x - b.x, y: p.y - b.y }
        b.tx = p.x - grab.x
        b.ty = p.y - grab.y
        world.bodies.splice(world.bodies.indexOf(b), 1)
        world.bodies.push(b)
        history = [{ x: p.x, y: p.y, t: performance.now() }]
        canvas.setPointerCapture(e.pointerId)
        canvas.style.cursor = "grabbing"
        disturbed = true
        audio.click()
      } else if (p.y > world.water.at(p.x) - 10) {
        world.splash(p.x, world.water.at(p.x), 420, 1, 20)
        canvas.setPointerCapture(e.pointerId)
        history = [{ x: p.x, y: p.y, t: performance.now() }]
        held = null
      }
    }
    const onMove = (e: PointerEvent) => {
      if (reduced) return
      const p = local(e)
      ptr.x = p.x
      ptr.y = p.y
      ptr.on = true
      if (held) {
        held.tx = p.x - grab.x
        held.ty = p.y - grab.y
        const now = performance.now()
        history.push({ x: p.x, y: p.y, t: now })
        while (history.length > 2 && now - history[0].t > 110) history.shift()
      } else if (e.buttons) {
        if (Math.abs(p.y - world.water.at(p.x)) < 40) {
          world.water.impulse(p.x, clamp(-(p.y - lastPointer.y) * 0.08, -1.2, 1.2), 28)
        }
      } else {
        canvas.style.cursor = hit(p.x, p.y) ? "grab" : "default"
      }
      lastPointer = p
    }
    const onLeave = () => {
      ptr.on = false
    }
    const onUp = (e: PointerEvent) => {
      if (e.pointerType === "touch") ptr.on = false
      const b = held
      held = null
      canvas.style.cursor = "default"
      if (!b) return
      b.held = false
      const a = history[0]
      const z = history[history.length - 1]
      const dt = (z.t - a.t) / 1000
      if (dt > 0.012) {
        b.vx = clamp((z.x - a.x) / dt, -4600, 4600)
        b.vy = clamp((z.y - a.y) / dt, -4600, 4600)
        b.w = clamp(b.vx * 0.0016, -9, 9)
      } else {
        b.vx = 0
        b.vy = 0
      }
      history = []
    }

    // Mouvement du téléphone
    const onMotion = (e: DeviceMotionEvent) => {
      const g = e.accelerationIncludingGravity
      if (!g || g.x == null || g.y == null) return
      const now = performance.now()
      const dt = lastMotionTs ? clamp((now - lastMotionTs) / 1000, 0.004, 0.1) : 0.016
      lastMotionTs = now
      lastMotion = now
      motionOn = true
      // Le capteur parle dans le repère de l'appareil : on le ramène à celui de l'écran s'il a tourné (paysage)
      const a = screen.orientation?.angle ?? 0
      const sx = a === 90 ? -g.y : a === 270 ? g.y : a === 180 ? -g.x : g.x
      const sy = a === 90 ? g.x : a === 270 ? -g.x : a === 180 ? -g.y : g.y
      shake.fromMotion(sx * motionSign, sy * motionSign, dt)
    }
    const Dm = typeof DeviceMotionEvent !== "undefined" ? (DeviceMotionEvent as DeviceMotionCtor) : null
    const needsPermission = !!Dm && typeof Dm.requestPermission === "function"
    const onMotionBtn = async () => {
      try {
        const r = await Dm!.requestPermission!()
        if (r === "granted" && motionBtn) motionBtn.hidden = true
      } catch {
        /* refus : on garde l'aquarium sans mouvement */
      }
    }
    // Sur iPhone la permission se demande sur un toucher ; ailleurs l'écoute démarre tout de suite
    if (!reduced && Dm) {
      window.addEventListener("devicemotion", onMotion)
      if (needsPermission && navigator.maxTouchPoints > 0 && !/Android/i.test(navigator.userAgent) && motionBtn) {
        motionBtn.hidden = false
        motionBtn.addEventListener("click", onMotionBtn)
      }
    }

    const ro = new ResizeObserver(resize)
    ro.observe(wrap)
    const mo = new MutationObserver(() => {
      buildScene()
      if (reduced && ready) drawFrame(0)
    })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    resize()

    if (!reduced) {
      canvas.addEventListener("pointerdown", onDown)
      canvas.addEventListener("pointermove", onMove)
      canvas.addEventListener("pointerup", onUp)
      canvas.addEventListener("pointercancel", onUp)
      canvas.addEventListener("pointerleave", onLeave)
      document.addEventListener("visibilitychange", onVisibility)
    }

    const fam = getComputedStyle(document.body).getPropertyValue("--font-display").trim()
    if (fam) family = `${fam}, system-ui, sans-serif`
    const monoVar = getComputedStyle(document.body).getPropertyValue("--font-geist-mono").trim()
    if (monoVar) mono = `${monoVar}, ui-monospace, monospace`
    // allSettled : sur Android les polices « Fallback » de next/font (Arial local) échouent,
    // avec Promise.all ce rejet empêchait l'aquarium de démarrer
    const fontLoad = Promise.allSettled([
      document.fonts?.load(`700 64px ${family}`, "40"),
      document.fonts?.load(`600 20px ${mono}`, "</>"),
    ])
    void Promise.race([fontLoad, new Promise((r) => setTimeout(r, 1800))]).then(() => {
      if (cancelled) return
      ready = true
      buildSprites()
      initBodies()
      world.water.updateSurface(0)
      if (reduced) drawFrame(0)
      else start()
    })

    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      mo.disconnect()
      canvas.removeEventListener("pointerdown", onDown)
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerup", onUp)
      canvas.removeEventListener("pointercancel", onUp)
      canvas.removeEventListener("pointerleave", onLeave)
      document.removeEventListener("visibilitychange", onVisibility)
      window.removeEventListener("devicemotion", onMotion)
      motionBtn?.removeEventListener("click", onMotionBtn)
      audio.setEnabled(false)
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    const el = termRef.current
    const cur = cursorRef.current
    if (!el || !cur) return
    const raw = window.location.pathname
    const path = raw.length > 40 ? `${raw.slice(0, 39)}…` : raw
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = `$ GET ${path}\n404 Not Found`
      cur.style.display = "none"
      return
    }
    const lines = [
      { t: `$ GET ${path}`, color: "", hold: 700 },
      { t: "404 Not Found", color: "#c7d2fe", hold: 1000 },
      { t: "> attrape un chiffre et lance-le", color: "", hold: 0 },
    ]
    let timer: ReturnType<typeof setTimeout>
    let blink: Animation | undefined
    let li = 0
    let ci = 0
    const tick = () => {
      const line = lines[li]
      if (ci === 0) {
        el.textContent = ""
        el.style.color = line.color
      }
      ci++
      el.textContent = line.t.slice(0, ci)
      if (ci < line.t.length) {
        timer = setTimeout(tick, 34 + Math.random() * 40)
      } else if (li < lines.length - 1) {
        li++
        ci = 0
        timer = setTimeout(tick, line.hold)
      } else {
        blink = cur.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1000, iterations: Infinity, easing: "steps(1, end)" })
      }
    }
    timer = setTimeout(tick, 900)
    return () => {
      clearTimeout(timer)
      blink?.cancel()
    }
  }, [])

  useEffect(() => {
    const box = linksRef.current
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const anims = [...box.querySelectorAll("a")].map((a, i) =>
      a.animate(
        [
          { transform: "translateY(0) rotate(-1.4deg)" },
          { transform: "translateY(-2px) rotate(1.4deg)" },
        ],
        { duration: 3200 + i * 650, direction: "alternate", iterations: Infinity, easing: "ease-in-out" },
      ),
    )
    return () => anims.forEach((a) => a.cancel())
  }, [])

  const toggleSound = () => {
    const next = !sound
    setSound(next)
    audioRef.current?.setEnabled(next)
    if (next) audioRef.current?.plouf(0.5)
  }

  const pill =
    "pointer-events-auto inline-flex [&[hidden]]:hidden items-center gap-2 rounded-full border border-foreground/15 bg-background/70 px-3.5 py-2 text-xs font-medium text-foreground/80 backdrop-blur transition hover:bg-background/90 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

  return (
    <Root ref={wrapRef as React.Ref<HTMLDivElement>} className="fixed inset-0 overflow-hidden bg-background">
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full touch-none select-none" />

      <div className="pointer-events-none relative z-10 flex flex-col items-center gap-5 px-6 pt-[max(4.5rem,11vh)] text-center">
        <h1 className="sr-only">404</h1>
        {note && (
          <p className="rounded-full border border-primary/40 bg-primary/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            {note}
          </p>
        )}
        <p className="text-balance font-medium text-foreground">
          <span className="block text-xl sm:text-2xl">{"Cette page n'existe pas."}</span>{" "}
          <span className="mt-1 block text-base text-muted-foreground sm:text-lg">{"This page doesn't exist."}</span>
        </p>
        <Link
          href="/"
          className="pointer-events-auto rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {"Retour à l'accueil"}
        </Link>
      </div>

      <div className="absolute right-3 top-3 z-10 flex gap-2 sm:right-5 sm:top-5">
        <button ref={motionBtnRef} type="button" hidden className={pill}>
          Activer le mouvement
        </button>
        <button type="button" aria-pressed={sound} onClick={toggleSound} className={pill}>
          {sound ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
          Son
        </button>
      </div>

      <div ref={linksRef} className="pointer-events-none absolute inset-x-0 bottom-12 z-10 flex justify-center gap-2.5 px-3 sm:bottom-14 sm:gap-4">
        {SHORTCUTS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="pointer-events-auto relative rounded-full border border-white/30 bg-violet-950/30 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur transition hover:bg-violet-950/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-violet-700 sm:px-5 sm:py-2 sm:text-sm"
          >
            {l.label}
            <span aria-hidden="true" className="absolute left-1/2 top-full h-2.5 w-0.5 -translate-x-1/2 rounded-b bg-white/35" />
          </Link>
        ))}
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-3 z-10 whitespace-pre-line px-4 text-center font-mono text-[11px] leading-5 text-white/85 sm:text-xs"
      >
        <span ref={termRef} />
        <span ref={cursorRef} className="ml-0.5 inline-block h-[1.05em] w-[0.55ch] translate-y-[0.18em] bg-white/80" />
      </p>
    </Root>
  )
}
