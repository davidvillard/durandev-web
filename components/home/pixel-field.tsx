'use client'

import { useEffect, useRef } from 'react'

const GAP = 26
const RADIUS = 180

/**
 * A grid of screen pixels behind the hero. Dots near the cursor grow and brighten; a few orange
 * ones twinkle. It only draws while on screen, and stays still with reduced motion.
 */
export function PixelField() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')!
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: -9999, y: -9999 }
    let dots: { x: number; y: number; orange: boolean; phase: number }[] = []
    let raf = 0
    let visible = true

    const resize = () => {
      const { width, height } = el.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      el.width = width * dpr
      el.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      dots = []
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          dots.push({ x, y, orange: Math.random() < 0.035, phase: Math.random() * Math.PI * 2 })
        }
      }
      if (reduce) draw(0)
    }

    const draw = (time: number) => {
      const { width, height } = el.getBoundingClientRect()
      ctx.clearRect(0, 0, width, height)
      for (const d of dots) {
        const near = Math.max(0, 1 - Math.hypot(d.x - pointer.x, d.y - pointer.y) / RADIUS)
        const twinkle = d.orange ? 0.5 + 0.5 * Math.sin(time / 700 + d.phase) : 0
        const size = 1.1 + near * 2.4 + twinkle * 0.8
        ctx.globalAlpha = d.orange ? 0.35 + twinkle * 0.55 : 0.14 + near * 0.75
        ctx.fillStyle = d.orange ? '#ff7a1a' : '#f5f5f7'
        ctx.fillRect(d.x - size / 2, d.y - size / 2, size, size)
      }
    }

    const loop = (time: number) => {
      if (visible) draw(time)
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      pointer.x = e.clientX - box.left
      pointer.y = e.clientY - box.top
    }

    const ro = new ResizeObserver(resize)
    ro.observe(el)
    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    io.observe(el)
    if (!reduce) {
      window.addEventListener('pointermove', onMove)
      raf = requestAnimationFrame(loop)
    }
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return <canvas ref={canvas} className="v-hero-field" aria-hidden="true" />
}
