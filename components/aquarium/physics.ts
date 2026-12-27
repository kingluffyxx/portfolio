// Logique de l'aquarium 404 : eau (colonnes + ressorts), chiffres, gouttes, bulles, secousse.
// Unités : pixels CSS et secondes, sauf l'eau (pixels par pas de simulation).

export const BASE_G = 1500
export const DT = 1 / 120
export const SPACING = 6

const WATER_K = 0.005
const WATER_DAMP = 0.016
const WATER_SPREAD = 0.05
const WATER_PASSES = 5
const WALL = 8

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

export class Water {
  n = 0
  width = 0
  level = 0
  h = new Float32Array(0)
  v = new Float32Array(0)
  surf = new Float32Array(0)
  private ld = new Float32Array(0)
  private rd = new Float32Array(0)

  resize(width: number, level: number) {
    this.width = width
    this.level = level
    const n = Math.ceil(width / SPACING) + 2
    if (n !== this.n) {
      this.n = n
      this.h = new Float32Array(n)
      this.v = new Float32Array(n)
      this.surf = new Float32Array(n).fill(level)
      this.ld = new Float32Array(n)
      this.rd = new Float32Array(n)
    }
  }

  step(tilt: number) {
    const { n, h, v, ld, rd } = this
    const cx = this.width / 2
    const max = this.level * 0.7
    for (let i = 0; i < n; i++) {
      const target = tilt * (i * SPACING - cx)
      v[i] += WATER_K * (target - h[i]) - WATER_DAMP * v[i]
      h[i] = clamp(h[i] + v[i], -max, max)
    }
    for (let p = 0; p < WATER_PASSES; p++) {
      for (let i = 0; i < n; i++) {
        if (i > 0) {
          ld[i] = WATER_SPREAD * (h[i] - h[i - 1])
          v[i - 1] += ld[i]
        }
        if (i < n - 1) {
          rd[i] = WATER_SPREAD * (h[i] - h[i + 1])
          v[i + 1] += rd[i]
        }
      }
      for (let i = 0; i < n; i++) {
        if (i > 0) h[i - 1] += ld[i]
        if (i < n - 1) h[i + 1] += rd[i]
      }
    }
  }

  // Calcule la hauteur visible (simulation + houle ambiante) une fois par image
  updateSurface(t: number) {
    const { n, h, surf } = this
    for (let i = 0; i < n; i++) {
      const x = i * SPACING
      const amb = Math.sin(x * 0.011 + t * 1.2) * 2.4 + Math.sin(x * 0.027 - t * 0.85) * 1.5
      surf[i] = this.level - h[i] + amb
    }
  }

  at(x: number) {
    const f = clamp(x / SPACING, 0, this.n - 2)
    const i = Math.floor(f)
    return this.surf[i] + (this.surf[i + 1] - this.surf[i]) * (f - i)
  }

  velocityAt(x: number) {
    const i = clamp(Math.round(x / SPACING), 0, this.n - 1)
    return this.v[i]
  }

  // amount > 0 : l'eau monte ; amount < 0 : elle s'enfonce
  impulse(x: number, amount: number, width: number) {
    const a = Math.max(0, Math.floor((x - width) / SPACING))
    const b = Math.min(this.n - 1, Math.ceil((x + width) / SPACING))
    for (let i = a; i <= b; i++) {
      const d = (i * SPACING - x) / width
      if (Math.abs(d) < 1) this.v[i] += amount * 0.5 * (1 + Math.cos(Math.PI * d))
    }
  }
}

export type Body = {
  ch: string
  x: number
  y: number
  vx: number
  vy: number
  a: number
  w: number
  hw: number
  hh: number
  rr: number
  held: boolean
  wet: boolean
  kind: "digit" | "logo"
  buoy: number
  up: number
  ph: number
  delay: number
  home: number
  tx: number
  ty: number
}

export type Fish = { x: number; y: number; vx: number; vy: number; g: string; s: number; c: number; ph: number }
export type Pointer = { x: number; y: number; on: boolean }

export type Drop = { x: number; y: number; vx: number; vy: number; r: number }
export type Bubble = { x: number; y: number; r: number; ph: number; sp: number }

export function extent(b: Body) {
  if (b.kind === "logo") return { hx: b.rr, hy: b.rr }
  const c = Math.abs(Math.cos(b.a))
  const s = Math.abs(Math.sin(b.a))
  return { hx: b.hw * c + b.hh * s, hy: b.hh * c + b.hw * s }
}

// Secousse : accélération de la fenêtre (ordinateur) ou de l'appareil (téléphone),
// lissée, amplifiée, plafonnée, puis ajoutée à la gravité.
export class Shake {
  gx = 0
  gy = 0
  // Inclinaison du téléphone : part lente du capteur (la gravité), de -1 à 1, positive quand le bord droit descend
  tilt = 0
  // Pente de l'eau pour qu'elle reste à l'horizontale réelle : tangente de l'angle du téléphone, de -1 à 1 (45°)
  slope = 0
  private px = Number.NaN
  private py = 0
  private vx = 0
  private vy = 0
  private bx = 0
  private by = 0
  private hasBase = false

  fromWindow(sx: number, sy: number, dt: number) {
    if (Number.isNaN(this.px)) {
      this.px = sx
      this.py = sy
      return
    }
    const vx = (sx - this.px) / dt
    const vy = (sy - this.py) / dt
    const ax = (vx - this.vx) / dt
    const ay = (vy - this.vy) / dt
    this.px = sx
    this.py = sy
    this.vx = vx
    this.vy = vy
    this.push(-ax * 0.06, -ay * 0.06, 2200, dt)
  }

  // x et y : accélération en m/s², repère de l'écran (y vers le haut de l'appareil)
  fromMotion(rx: number, ry: number, dt: number) {
    if (!this.hasBase) {
      this.bx = rx
      this.by = ry
      this.hasBase = true
    }
    const k = 1 - Math.exp(-dt / 0.45)
    this.bx += (rx - this.bx) * k
    this.by += (ry - this.by) * k
    this.tilt = clamp(-this.bx / 9.81, -1, 1)
    // téléphone presque à plat : la gravité dans le plan de l'écran est faible et bruitée, on atténue
    const inPlane = clamp(Math.hypot(this.bx, this.by) / 5, 0, 1)
    this.slope = clamp(-this.bx / Math.max(Math.abs(this.by), 3), -1, 1) * inPlane
    this.push(-(rx - this.bx) * 140, (ry - this.by) * 140, 2200, dt)
  }

  private push(tx: number, ty: number, cap: number, dt: number) {
    const dead = (v: number) => (Math.abs(v) < 160 ? 0 : v)
    const a = 1 - Math.exp(-dt / 0.07)
    this.gx += (clamp(dead(tx), -cap, cap) - this.gx) * a
    this.gy += (clamp(dead(ty), -cap, cap) - this.gy) * a
  }

  relax(dt: number) {
    const k = Math.exp(-dt / 0.35)
    this.gx *= k
    this.gy *= k
  }
}

export type WorldEvents = {
  onSplash?: (strength: number, x: number) => void
  onPop?: (x: number) => void
  onScatter?: () => void
}

export class World {
  width = 0
  height = 0
  floorY = 0
  gx = 0
  gy = BASE_G
  water = new Water()
  bodies: Body[] = []
  drops: Drop[] = []
  bubbles: Bubble[] = []
  events: WorldEvents = {}
  fish: Fish[] = []
  pointer: Pointer = { x: -999, y: -999, on: false }
  private scatter = 0
  private spawn = 0

  resize(width: number, height: number) {
    this.width = width
    this.height = height
    this.floorY = height - Math.max(96, height * 0.11)
    this.water.resize(width, height * (width < height ? 0.53 : 0.58))
  }

  // tilt : gravité latérale tenue (téléphone penché), à part de la secousse pour ne pas affoler les poissons en continu
  private tiltG = 0
  private slope = 0
  setGravity(gx: number, gy: number, tilt = 0, slope = 0) {
    this.slope = slope
    this.tiltG = tilt * BASE_G * 0.8
    this.gx = gx + this.tiltG
    this.gy = clamp(BASE_G + gy, 250, 3400)
  }

  step(dt: number) {
    const water = this.water
    water.step(clamp((this.gx - this.tiltG) / BASE_G, -1, 1) * 0.26 + this.slope)
    if (Math.abs(this.gy - BASE_G) > 40) {
      const kick = (BASE_G - this.gy) * 0.00018
      for (let i = 0; i < water.n; i++) water.v[i] += kick
    }
    for (const b of this.bodies) this.stepBody(b, dt)
    this.collide()
    for (const b of this.bodies) {
      const { hx } = extent(b)
      b.x = clamp(b.x, hx + WALL, Math.max(hx + WALL, this.width - WALL - hx))
    }
    this.stepParticles(dt)
    this.stepFish(dt)
  }

  initFish(glyphs: string[], size: number) {
    const cx = this.width / 2
    const cy = this.water.level + (this.floorY - this.water.level) * 0.4
    this.fish = glyphs.map((g, i) => ({
      x: cx + (Math.random() - 0.5) * 200,
      y: cy + (Math.random() - 0.5) * 90,
      vx: (Math.random() < 0.5 ? -1 : 1) * (50 + Math.random() * 30),
      vy: (Math.random() - 0.5) * 20,
      g,
      s: size * (0.85 + Math.random() * 0.35),
      c: i % 3,
      ph: Math.random() * 6.28,
    }))
  }

  // Règles de banc : cohésion, alignement, séparation, plus la fuite (curseur, chiffres, secousse)
  private stepFish(dt: number) {
    const fish = this.fish
    const p = this.pointer
    const shaken = Math.abs(this.gx - this.tiltG) + Math.abs(this.gy - BASE_G)
    if (shaken > 600 && this.scatter <= 0) {
      this.scatter = 1.8
      for (const f of fish) {
        f.vx += (Math.random() - 0.5) * 700
        f.vy += (Math.random() - 0.5) * 400
      }
      this.events.onScatter?.()
    }
    const scattered = this.scatter > 0
    this.scatter -= dt
    for (const f of fish) {
      let n = 0
      let cx = 0
      let cy = 0
      let avx = 0
      let avy = 0
      let sx = 0
      let sy = 0
      for (const o of fish) {
        if (o === f) continue
        const dx = o.x - f.x
        const dy = o.y - f.y
        const d2 = dx * dx + dy * dy
        if (d2 < 22500) {
          n++
          cx += o.x
          cy += o.y
          avx += o.vx
          avy += o.vy
        }
        if (d2 < 1600 && d2 > 0.01) {
          sx -= dx / d2
          sy -= dy / d2
        }
      }
      let ax = sx * 9000
      let ay = sy * 9000
      if (n > 0 && !scattered) {
        ax += (cx / n - f.x) * 0.9 + (avx / n - f.vx) * 2.2
        ay += (cy / n - f.y) * 0.9 + (avy / n - f.vy) * 2.2
      }
      f.ph += dt * 0.8
      ax += Math.cos(f.ph) * 25
      ay += Math.sin(f.ph * 0.7) * 15
      if (p.on) {
        const dx = f.x - p.x
        const dy = f.y - p.y
        const d = Math.hypot(dx, dy)
        if (d < 150 && d > 0.1) {
          const k = 1 - d / 150
          ax += (dx / d) * k * 1600
          ay += (dy / d) * k * 1600
        }
      }
      for (const b of this.bodies) {
        const dx = f.x - b.x
        const dy = f.y - b.y
        const d = Math.hypot(dx, dy) || 1
        const r = b.rr + 26
        if (d < r) {
          const k = 1 - d / r
          const push = k * (220 + Math.hypot(b.vx, b.vy) * 3.5)
          ax += (dx / d) * push
          ay += (dy / d) * push
        }
      }
      const top = this.water.at(f.x) + 24
      const bottom = this.floorY - 28
      if (f.y < top) ay += (top - f.y) * 14
      if (f.y > bottom) ay -= (f.y - bottom) * 14
      if (f.x < 28) ax += (28 - f.x) * 14
      if (f.x > this.width - 28) ax -= (f.x - (this.width - 28)) * 14
      ax += this.gx * 0.08
      f.vx += ax * dt
      f.vy += ay * dt * 0.7
      const sp = Math.hypot(f.vx, f.vy)
      const max = 300
      if (sp > max) {
        f.vx *= max / sp
        f.vy *= max / sp
      } else if (sp < 45) {
        const k = sp < 1 ? 0 : 45 / sp
        f.vx = k ? f.vx * k : 45
        f.vy *= k || 1
      }
      const drag = Math.exp(-0.55 * dt)
      f.vx *= drag
      f.vy *= drag
      f.x += f.vx * dt
      f.y += f.vy * dt
      f.y = clamp(f.y, this.water.level - 40, this.floorY)
    }
  }

  private stepBody(b: Body, dt: number) {
    const water = this.water
    if (b.delay > 0) {
      b.delay -= dt
      return
    }
    b.ph += dt
    const { hy } = extent(b)
    const surf = water.at(b.x)
    const f = clamp((b.y + hy - surf) / (2 * hy), 0, 1)

    if (b.held) {
      b.vx = clamp((b.tx - b.x) * 26, -5200, 5200)
      b.vy = clamp((b.ty - b.y) * 26, -5200, 5200)
      b.w *= Math.exp(-6 * dt)
      b.a += (0 - b.a) * Math.min(1, 3 * dt) + b.w * dt
    } else {
      b.vx += this.gx * (1 - 0.55 * f) * dt
      b.vy += this.gy * (1 - b.buoy * f) * dt
      const speed = Math.hypot(b.vx, b.vy)
      const drag = f * (1.5 + speed * 0.0014)
      b.vx *= Math.exp(-drag * dt)
      b.vy *= Math.exp(-(drag + f * 1.8) * dt)
      if (b.kind === "logo") b.vx += (b.home - b.x) * (f > 0.1 ? 0.3 : 0.05) * dt
      if (b.kind === "logo" && f > 0.2) b.vx += Math.sin(b.ph * 0.7 + b.x * 0.004) * 55 * dt
      if (f > 0 && f < 1) {
        const slope = (water.at(b.x + hy) - water.at(b.x - hy)) / (2 * hy)
        b.vx += slope * 900 * f * dt
        b.vy += (-water.velocityAt(b.x) / DT - b.vy) * Math.min(1, 5 * dt) * f
      }
      // les logos se redressent plus vite et ne penchent jamais assez pour être lus à l'envers
      b.w -= Math.sin(b.a) * (10 + 16 * f) * (b.kind === "logo" ? 2.5 : b.up) * dt
      b.w *= Math.exp(-(0.8 + 3.2 * f) * dt)
      b.a += b.w * dt
      if (b.kind === "logo") b.a = clamp(b.a, -0.35, 0.35)
    }

    b.x += b.vx * dt
    b.y += b.vy * dt

    const e = extent(b)
    if (b.x - e.hx < WALL) {
      b.x = e.hx + WALL
      b.vx = Math.abs(b.vx) * 0.55
      b.w += b.vy * 0.0004
    } else if (b.x + e.hx > this.width - WALL) {
      b.x = this.width - WALL - e.hx
      b.vx = -Math.abs(b.vx) * 0.55
      b.w -= b.vy * 0.0004
    }
    if (b.y - e.hy < 0) {
      b.y = e.hy
      b.vy = Math.abs(b.vy) * 0.45
    }
    if (b.y + e.hy > this.floorY) {
      b.y = this.floorY - e.hy
      if (b.vy > 0) b.vy = -b.vy * 0.28
      b.vx *= Math.exp(-3.5 * dt)
      b.w *= Math.exp(-3 * dt)
    }

    // Contact avec la surface : éclaboussures et déplacement d'eau
    const e2 = extent(b)
    const surf2 = water.at(b.x)
    const f2 = clamp((b.y + e2.hy - surf2) / (2 * e2.hy), 0, 1)
    const wet = f2 > 0.02
    const speed = Math.hypot(b.vx, b.vy)
    if (wet !== b.wet && speed > 140) this.splash(b.x, surf2, speed, wet ? 1 : -1, e2.hx, clamp(e2.hx / 90, 0.25, 1.3))
    b.wet = wet
    if (f2 > 0 && f2 < 1) {
      const wgt = Math.min(1, 4 * f2 * (1 - f2))
      const target = -b.vy * DT * 0.5
      const a = Math.max(0, Math.floor((b.x - e2.hx) / SPACING))
      const z = Math.min(water.n - 1, Math.ceil((b.x + e2.hx) / SPACING))
      for (let i = a; i <= z; i++) {
        const d = (i * SPACING - b.x) / e2.hx
        const k = 0.5 * (1 + Math.cos(Math.PI * clamp(d, -1, 1)))
        water.v[i] += (target - water.v[i]) * 0.1 * wgt * k
      }
    }
    if (f2 > 0.3 && speed > 380 && Math.random() < dt * speed * 0.012) {
      this.bubbles.push(this.newBubble(b.x + (Math.random() - 0.5) * e2.hx, b.y + (Math.random() - 0.3) * e2.hy, 2 + Math.random() * 3))
    }
  }

  splash(x: number, y: number, speed: number, dir: 1 | -1, width: number, scale = 1) {
    const s = clamp(speed / 1500, 0.08, 1.2) * scale
    this.water.impulse(x, -dir * clamp(speed * DT * 0.22, 0.4, 5.5) * scale, width * 1.1)
    const count = Math.round(6 + s * 40)
    for (let i = 0; i < count && this.drops.length < 220; i++) {
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.1
      const sp = (160 + Math.random() * 520) * (0.4 + s)
      this.drops.push({
        x: x + (Math.random() - 0.5) * width,
        y: y - 2,
        vx: Math.cos(ang) * sp,
        vy: Math.sin(ang) * sp,
        r: 1.6 + Math.random() * 3.4,
      })
    }
    if (dir === 1) {
      const nb = Math.round(3 + s * 10)
      for (let i = 0; i < nb && this.bubbles.length < 90; i++) {
        this.bubbles.push(this.newBubble(x + (Math.random() - 0.5) * width * 1.2, y + 10 + Math.random() * 60, 1.5 + Math.random() * 4))
      }
    }
    this.events.onSplash?.(clamp(s, 0, 1), x)
  }

  private newBubble(x: number, y: number, r: number): Bubble {
    return { x, y, r, ph: Math.random() * 6.28, sp: 30 + Math.random() * 40 + r * 9 }
  }

  private collide() {
    const bs = this.bodies
    for (let i = 0; i < bs.length; i++) {
      for (let j = i + 1; j < bs.length; j++) {
        const a = bs[i]
        const b = bs[j]
        if (a.delay > 0 || b.delay > 0) continue
        if (a.kind === "logo" && b.kind === "digit") this.contactBox(b, a)
        else if (a.kind === "digit" && b.kind === "logo") this.contactBox(a, b)
        else this.contactCircle(a, b)
      }
    }
  }

  private push(a: Body, b: Body, nx: number, ny: number, over: number, ia: number, ib: number) {
    const tot = ia + ib
    if (tot === 0) return
    a.x -= nx * over * (ia / tot)
    a.y -= ny * over * (ia / tot)
    b.x += nx * over * (ib / tot)
    b.y += ny * over * (ib / tot)
    const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
    if (rv < 0) {
      const j = (-(1 + 0.5) * rv) / tot
      a.vx -= nx * j * ia
      a.vy -= ny * j * ia
      b.vx += nx * j * ib
      b.vy += ny * j * ib
      const tv = (b.vx - a.vx) * -ny + (b.vy - a.vy) * nx
      a.w += tv * 0.004 * ia
      b.w += tv * 0.004 * ib
    }
  }

  private contactCircle(a: Body, b: Body) {
    const dx = b.x - a.x
    const dy = b.y - a.y
    const min = a.rr + b.rr
    const d2 = dx * dx + dy * dy
    if (a.kind === "logo" && b.kind === "logo" && d2 > 0 && d2 < min * min * 3.4) {
      const d = Math.sqrt(d2)
      const k = (1 - d / (min * 1.84)) * 300 * DT
      if (k > 0) {
        a.vx -= (dx / d) * k
        a.vy -= (dy / d) * k * 0.4
        b.vx += (dx / d) * k
        b.vy += (dy / d) * k * 0.4
      }
    }
    if (d2 >= min * min || d2 === 0) return
    const d = Math.sqrt(d2)
    this.push(a, b, dx / d, dy / d, min - d, a.held ? 0 : 1, b.held ? 0 : 1)
  }

  // Chiffre (boîte tournée) contre logo (disque) ; le chiffre pèse bien plus lourd
  private contactBox(dgt: Body, logo: Body) {
    const c = Math.cos(-dgt.a)
    const s = Math.sin(-dgt.a)
    const dx = logo.x - dgt.x
    const dy = logo.y - dgt.y
    const lx = dx * c - dy * s
    const ly = dx * s + dy * c
    const cx = clamp(lx, -dgt.hw, dgt.hw)
    const cy = clamp(ly, -dgt.hh, dgt.hh)
    let ex = lx - cx
    let ey = ly - cy
    let d = Math.hypot(ex, ey)
    let over: number
    if (d > 1e-6) {
      if (d >= logo.rr) return
      over = logo.rr - d
    } else {
      const px = dgt.hw - Math.abs(lx)
      const py = dgt.hh - Math.abs(ly)
      if (px < py) {
        ex = lx < 0 ? -1 : 1
        ey = 0
        over = px + logo.rr
      } else {
        ex = 0
        ey = ly < 0 ? -1 : 1
        over = py + logo.rr
      }
      d = 1
    }
    const lnx = ex / d
    const lny = ey / d
    const ca = Math.cos(dgt.a)
    const sa = Math.sin(dgt.a)
    const nx = lnx * ca - lny * sa
    const ny = lnx * sa + lny * ca
    this.push(dgt, logo, nx, ny, over, dgt.held ? 0 : 0.08, logo.held ? 0 : 1)
  }

  private stepParticles(dt: number) {
    const water = this.water
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i]
      d.vy += this.gy * dt
      d.vx += this.gx * 0.4 * dt
      d.x += d.vx * dt
      d.y += d.vy * dt
      if ((d.vy > 0 && d.y > water.at(d.x)) || d.y > this.height + 20 || d.x < -20 || d.x > this.width + 20) {
        if (d.vy > 0 && d.y <= this.height) water.impulse(d.x, -d.r * 0.14, 10)
        this.drops[i] = this.drops[this.drops.length - 1]
        this.drops.pop()
      }
    }
    for (let i = this.bubbles.length - 1; i >= 0; i--) {
      const b = this.bubbles[i]
      b.y -= b.sp * dt
      b.ph += dt * 3
      b.x += Math.sin(b.ph) * 14 * dt + this.gx * 0.012 * dt
      const s = water.at(b.x)
      if (b.y - b.r < s) {
        water.impulse(b.x, b.r * 0.05, 14)
        if (Math.random() < 0.35) this.events.onPop?.(b.x)
        this.bubbles[i] = this.bubbles[this.bubbles.length - 1]
        this.bubbles.pop()
      }
    }
    this.spawn -= dt
    if (this.spawn <= 0) {
      this.spawn = 0.18 + Math.random() * 0.45
      if (this.bubbles.length < 60) {
        this.bubbles.push(this.newBubble(Math.random() * this.width, this.floorY - 6, 1.5 + Math.random() * 4.5))
      }
    }
  }
}
