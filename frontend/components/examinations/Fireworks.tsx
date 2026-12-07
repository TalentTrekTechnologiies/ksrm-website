"use client"

import { useEffect, useRef } from "react"

const COLOURS = ["#D4A500", "#2B3490", "#e4572e", "#17a398", "#f7c948", "#8e44ad"]
const RUN_MS = 4500

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  colour: string
}

/**
 * Crackers over the page for a few seconds when every subject is passed. Drawn
 * on one canvas with no library, never in the way of a click, and not shown to
 * anyone whose device asks for less motion.
 */
export default function Fireworks() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const scale = Math.min(window.devicePixelRatio || 1, 2)
    const w = window.innerWidth
    const h = window.innerHeight
    canvas.width = w * scale
    canvas.height = h * scale
    ctx.scale(scale, scale)

    let sparks: Spark[] = []
    const burst = () => {
      const x = w * (0.15 + Math.random() * 0.7)
      const y = h * (0.12 + Math.random() * 0.4)
      const colour = COLOURS[Math.floor(Math.random() * COLOURS.length)]
      // Fewer on a phone, so an old one does not stutter.
      const count = w < 600 ? 36 : 64
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count
        const speed = 90 + Math.random() * 170
        sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 1, colour })
      }
    }

    const start = performance.now()
    let last = start
    let nextBurst = start
    let frame = 0
    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (now >= nextBurst && now - start < RUN_MS - 1200) {
        burst()
        nextBurst = now + 280 + Math.random() * 260
      }
      ctx.clearRect(0, 0, w, h)
      sparks = sparks.filter((s) => s.life > 0)
      for (const s of sparks) {
        s.vy += 130 * dt
        s.vx *= 1 - 0.9 * dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.life -= dt / 1.3
        ctx.globalAlpha = Math.max(s.life, 0)
        ctx.fillStyle = s.colour
        ctx.beginPath()
        ctx.arc(s.x, s.y, 2.6, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      if (now - start < RUN_MS || sparks.length) frame = requestAnimationFrame(draw)
      else ctx.clearRect(0, 0, w, h)
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="results-noprint"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 9999 }}
    />
  )
}
