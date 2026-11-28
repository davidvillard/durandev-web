'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ORBALLO_EVENT, type OrballoMessage, type OrballoMood } from '@/lib/orballo'

gsap.registerPlugin(useGSAP)

/** Sections Orballo comments on the first time they come into view. */
const HINTS: Record<string, string> = {
  trabajos: 'Estos son algunos proyectos de David. Pasa el ratón por encima.',
  proceso: 'Así trabaja David: cuatro pasos y sin sorpresas.',
  contacto: 'Tres preguntas y David te escribe en menos de 24 horas.',
}
const GREETING = '¡Hola! Soy Orballo. Si tienes dudas, pregúntame.'
// Left arm pivot in the SVG's 120×112 viewBox; the arm points left at rest.
const ARM_L = { x: 26, y: 83.5 }

type Bubble = { text: string; mood: OrballoMood }

/** The site's mascot: a Galician drizzle cloud with headphones that opens the chat. */
export function Orballo({ name, open, talking, onToggle }: { name: string; open: boolean; talking: boolean; onToggle: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [bubble, setBubble] = useState<Bubble | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const reduce = useRef(false)

  const { contextSafe } = useGSAP(
    () => {
      reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce.current) return

      gsap.from('.orballo-figure', { y: 60, duration: 0.9, ease: 'back.out(1.6)', delay: 0.8 })
      gsap.from('.orballo-figure', { autoAlpha: 0, duration: 0.4, delay: 0.8 })
      const float = gsap.to('.orballo-figure', { y: -5, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.7 })
      gsap.set('#orb-drops path', { autoAlpha: 0 })
      gsap.to('#orb-drops path', { keyframes: { y: [-8, 0, 7], autoAlpha: [0, 1, 0] }, duration: 1.3, ease: 'none', stagger: { each: 0.45, repeat: -1 } })

      let asleep = false
      let wokenOnce = false
      let nextBlink: gsap.core.Tween | undefined
      const blink = () => {
        gsap.to('#orb-eyes', { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: 1 })
        nextBlink = gsap.delayedCall(gsap.utils.random(2.2, 5), blink)
      }
      nextBlink = gsap.delayedCall(2.5, blink)

      // After a while without activity he falls asleep; any movement wakes him up.
      const zzz = gsap.timeline({ paused: true, repeat: -1 }).fromTo(
        '#orb-zzz text',
        { autoAlpha: 0, x: 0, y: 0 },
        { keyframes: { autoAlpha: [0, 1, 0], x: [0, 5, 10], y: [0, -12, -24] }, duration: 2.4, ease: 'none', stagger: 0.8 },
      )
      const sleep = () => {
        if (openRef.current) return void idle.restart(true)
        asleep = true
        nextBlink?.kill()
        gsap.to('#orb-eyes', { scaleY: 0.12, transformOrigin: '50% 50%', duration: 0.7, ease: 'power2.inOut' })
        gsap.to(float, { timeScale: 0.4, duration: 1 })
        gsap.set('#orb-zzz', { autoAlpha: 1 })
        zzz.restart()
      }
      const idle = gsap.delayedCall(25, sleep)
      const wake = () => {
        idle.restart(true)
        if (!asleep) return
        asleep = false
        zzz.pause(0)
        gsap.set('#orb-zzz', { autoAlpha: 0 })
        gsap.to(float, { timeScale: 1, duration: 0.3 })
        gsap.timeline()
          .to('#orb-eyes', { scaleY: 1.3, transformOrigin: '50% 50%', duration: 0.12 })
          .to('#orb-eyes', { scaleY: 1, duration: 0.35, ease: 'back.out(3)' })
        gsap.fromTo(svg.current, { y: 0 }, { y: -12, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 })
        nextBlink = gsap.delayedCall(2, blink)
        if (!wokenOnce) {
          wokenOnce = true
          say.current({ text: '¡Uy! Me había quedado frito. ¿Seguimos?' })
        }
      }
      const activity = ['pointermove', 'scroll', 'keydown', 'touchstart'] as const
      activity.forEach((type) => window.addEventListener(type, wake, { passive: true }))

      // Eyes follow the cursor within a small radius.
      const eyeX = gsap.quickTo('#orb-eyes', 'x', { duration: 0.4, ease: 'power3.out' })
      const eyeY = gsap.quickTo('#orb-eyes', 'y', { duration: 0.4, ease: 'power3.out' })
      const onMove = (e: PointerEvent) => {
        const box = svg.current?.getBoundingClientRect()
        if (!box) return
        const dx = e.clientX - (box.left + box.width / 2)
        const dy = e.clientY - (box.top + box.height / 2)
        const len = Math.hypot(dx, dy) || 1
        eyeX((dx / len) * 2.4)
        eyeY((dy / len) * 2)
      }
      window.addEventListener('pointermove', onMove)
      return () => {
        window.removeEventListener('pointermove', onMove)
        activity.forEach((type) => window.removeEventListener(type, wake))
      }
    },
    { scope: root },
  )

  const wave = contextSafe(() => {
    if (reduce.current) return
    gsap.timeline()
      .to('#orb-arm-r', { rotation: -55, svgOrigin: '94 83.5', duration: 0.25, ease: 'power2.out' })
      .to('#orb-arm-r', { rotation: -25, svgOrigin: '94 83.5', duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' })
      .to('#orb-arm-r', { rotation: 0, svgOrigin: '94 83.5', duration: 0.35, ease: 'back.out(2)' })
  })

  const point = contextSafe((target: Element) => {
    const box = svg.current?.getBoundingClientRect()
    if (!box || reduce.current) return
    const t = target.getBoundingClientRect()
    const px = box.left + (ARM_L.x / 120) * box.width
    const py = box.top + (ARM_L.y / 112) * box.height
    const angle = (Math.atan2(t.top + t.height / 2 - py, t.left + t.width / 2 - px) * 180) / Math.PI
    // The arm rests pointing at 180°; keep it within what a cloud arm can do.
    const rotation = gsap.utils.clamp(-45, 110, gsap.utils.wrap(-180, 180, angle - 180))
    gsap.timeline()
      .to('#orb-arm-l', { rotation, svgOrigin: `${ARM_L.x} ${ARM_L.y}`, duration: 0.45, ease: 'back.out(2)' })
      .to('#orb-arm-l', { rotation: 0, svgOrigin: `${ARM_L.x} ${ARM_L.y}`, duration: 0.5, ease: 'power2.inOut' }, '+=3.2')
  })

  const shake = contextSafe(() => {
    if (reduce.current) return
    gsap.fromTo('.orballo-figure', { x: -3 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.3)' })
  })

  const openRef = useRef(open)
  openRef.current = open

  // Kept in a ref so the listeners below are attached once and always call the latest version.
  const say = useRef<(message: OrballoMessage) => void>(() => {})
  say.current = (message) => {
    if (openRef.current) return
    clearTimeout(hideTimer.current)
    setBubble({ text: message.text, mood: message.mood ?? 'happy' })
    if (message.target) point(message.target)
    if (message.mood === 'warn') shake()
    hideTimer.current = setTimeout(() => setBubble(null), 2500 + message.text.length * 45)
  }
  const waveRef = useRef(wave)
  waveRef.current = wave

  // Messages from the rest of the page (the form, for example).
  useEffect(() => {
    const onSay = (e: Event) => say.current((e as CustomEvent<OrballoMessage>).detail)
    window.addEventListener(ORBALLO_EVENT, onSay)
    return () => window.removeEventListener(ORBALLO_EVENT, onSay)
  }, [])

  // Greeting once per visit, then one comment per section.
  useEffect(() => {
    let greeted = false
    try {
      greeted = sessionStorage.getItem('orballo-greeted') === '1'
    } catch {
      // storage blocked: greet every time
    }
    const timer = greeted
      ? undefined
      : setTimeout(() => {
          try {
            sessionStorage.setItem('orballo-greeted', '1')
          } catch {}
          say.current({ text: GREETING })
          waveRef.current()
        }, 1900)

    const seen = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (!entry.isIntersecting || seen.has(id)) continue
          seen.add(id)
          observer.unobserve(entry.target)
          const touch = id === 'trabajos' && window.matchMedia('(pointer: coarse)').matches
          const text = touch ? 'Estos son algunos proyectos de David. Toca uno para verlo.' : HINTS[id]
          say.current({ text, target: entry.target.querySelector('h2') ?? entry.target })
        }
      },
      { threshold: 0.35 },
    )
    for (const id of Object.keys(HINTS)) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    // At the footer he says goodbye and the big wordmark hops letter by letter.
    const footer = document.querySelector('.v-footer')
    const hops: ReturnType<typeof setTimeout>[] = []
    const goodbye = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        goodbye.disconnect()
        const word = footer?.querySelector('.v-footer-mail') ?? footer
        say.current({ text: '¡Gracias por pasarte! Si te animas, escríbele a David aquí.', target: word })
        waveRef.current()
        if (reduce.current) return
        footer?.querySelectorAll('.v-footer-word span[aria-hidden]').forEach((letter, i) => {
          hops.push(setTimeout(() => letter.classList.add('is-hop'), 500 + i * 90))
        })
      },
      { threshold: 0.4 },
    )
    if (footer) goodbye.observe(footer)

    return () => {
      clearTimeout(timer)
      hops.forEach(clearTimeout)
      observer.disconnect()
      goodbye.disconnect()
    }
  }, [])

  useEffect(() => {
    if (open) {
      clearTimeout(hideTimer.current)
      setBubble(null)
    }
  }, [open])

  // Mouth moves while the chat is "typing" an answer.
  useGSAP(
    () => {
      if (!talking || reduce.current) return
      gsap.set('#orb-smile', { autoAlpha: 0 })
      gsap.set('#orb-mouth', { autoAlpha: 1 })
      gsap.fromTo('#orb-mouth', { scaleY: 0.3 }, { scaleY: 1, transformOrigin: '50% 50%', duration: 0.12, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    },
    { scope: root, dependencies: [talking], revertOnUpdate: true },
  )

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  return (
    <div className="orballo" ref={root}>
      {bubble && !open && (
        <button type="button" className={`orballo-bubble is-${bubble.mood}`} onClick={onToggle}>
          {bubble.text}
        </button>
      )}
      <p className="sr-only" aria-live="polite">{bubble && !open ? bubble.text : ''}</p>
      <button
        type="button"
        className={open ? 'orballo-btn is-open' : 'orballo-btn'}
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="orb-panel"
        aria-label={open ? `Cerrar chat con ${name}` : `Abrir chat con ${name}`}
      >
        <span className="orballo-figure">
          <OrballoArt ref={svg} />
        </span>
      </button>
    </div>
  )
}

/** The mascot drawing. Ids are scoped by the component's GSAP context. */
export function OrballoArt({ ref, className }: { ref?: React.Ref<SVGSVGElement>; className?: string }) {
  return (
    <svg ref={ref} className={className} viewBox="0 0 120 112" aria-hidden="true" focusable="false">
      <g id="orb-drops" fill="#c7c7cc">
        <path d="M44 98c2.5 4 3 6 0 8.5-3-2.5-2.5-4.5 0-8.5z" />
        <path d="M60 102c2.5 4 3 6 0 8.5-3-2.5-2.5-4.5 0-8.5z" />
        <path d="M76 98c2.5 4 3 6 0 8.5-3-2.5-2.5-4.5 0-8.5z" />
      </g>
      <rect id="orb-arm-l" x="8" y="78" width="18" height="11" rx="5.5" fill="#d9d9de" />
      <rect id="orb-arm-r" x="94" y="78" width="18" height="11" rx="5.5" fill="#d9d9de" />
      <g fill="#d9d9de">
        <circle cx="34" cy="66" r="18" /><circle cx="49" cy="47" r="20" /><circle cx="72" cy="43" r="22" /><circle cx="88" cy="62" r="19" /><ellipse cx="61" cy="76" rx="44" ry="17" />
      </g>
      <g fill="#f5f5f7">
        <circle cx="34" cy="64" r="16.5" /><circle cx="49" cy="45" r="18.5" /><circle cx="72" cy="41" r="20.5" /><circle cx="88" cy="60" r="17.5" /><ellipse cx="61" cy="73" rx="42" ry="15" />
      </g>
      <path d="M20 52C16 0 104 0 100 52" fill="none" stroke="#2c2c2e" strokeWidth="6" strokeLinecap="round" />
      <rect x="12" y="48" width="16" height="26" rx="7" fill="#ff7a1a" /><rect x="25" y="52" width="5" height="18" rx="2.5" fill="#2c2c2e" />
      <rect x="92" y="48" width="16" height="26" rx="7" fill="#ff7a1a" /><rect x="90" y="52" width="5" height="18" rx="2.5" fill="#2c2c2e" />
      <g fill="#ff7a1a" opacity=".35"><ellipse cx="42" cy="71" rx="5" ry="3" /><ellipse cx="78" cy="71" rx="5" ry="3" /></g>
      <g id="orb-eyes">
        <ellipse cx="50" cy="61" rx="4.6" ry="6" fill="#1c1c1e" /><circle cx="51.6" cy="58.6" r="1.6" fill="#fff" />
        <ellipse cx="70" cy="61" rx="4.6" ry="6" fill="#1c1c1e" /><circle cx="71.6" cy="58.6" r="1.6" fill="#fff" />
      </g>
      <path id="orb-smile" d="M55 71q5 5 10 0" fill="none" stroke="#1c1c1e" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse id="orb-mouth" cx="60" cy="73" rx="3.6" ry="3.2" fill="#1c1c1e" opacity="0" />
      <g id="orb-zzz" fill="#a1a1a6" fontWeight="700" fontFamily="var(--font-poppins), sans-serif" opacity="0">
        <text x="98" y="30" fontSize="11">z</text>
        <text x="98" y="30" fontSize="14">z</text>
        <text x="98" y="30" fontSize="17">Z</text>
      </g>
    </svg>
  )
}
