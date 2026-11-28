'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { MASCOT_EVENT, type MascotMessage, type MascotMood } from '@/lib/mascot'

gsap.registerPlugin(useGSAP)

/** Sections the mascot comments on the first time they come into view. */
const HINTS: Record<string, string> = {
  trabajos: 'Estos son algunos proyectos de David. Pasa el ratón por encima.',
  proceso: 'Así trabaja David: cuatro pasos y sin sorpresas.',
  contacto: 'Tres preguntas y David te escribe en menos de 24 horas.',
}
const GREETING = '¡Hola! Soy Polbo. Si tienes dudas, pregúntame.'
// Tentacle pivots in the SVG's 120×112 viewBox; the left one points left at rest.
const ARM_L = { x: 36, y: 58 }
const ARM_R = '84 58'

type Bubble = { text: string; mood: MascotMood }

/** The site's mascot, Polbo: a Galician octopus coding on a laptop. It opens the chat. */
export function Mascot({ name, open, talking, onToggle }: { name: string; open: boolean; talking: boolean; onToggle: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const svg = useRef<SVGSVGElement>(null)
  const [bubble, setBubble] = useState<Bubble | null>(null)
  const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const reduce = useRef(false)

  const { contextSafe } = useGSAP(
    () => {
      reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduce.current) return

      gsap.from('.mascot-figure', { y: 60, duration: 0.9, ease: 'back.out(1.6)', delay: 0.8 })
      gsap.from('.mascot-figure', { autoAlpha: 0, duration: 0.4, delay: 0.8 })
      const float = gsap.to('.mascot-figure', { y: -5, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.7 })
      gsap.fromTo('#m-legs path', { rotation: -7 }, { rotation: 7, transformOrigin: '50% 0%', duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: 0.2 })

      let asleep = false
      let wokenOnce = false
      let nextBlink: gsap.core.Tween | undefined
      const blink = () => {
        gsap.to('#m-eyes', { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.08, yoyo: true, repeat: 1 })
        nextBlink = gsap.delayedCall(gsap.utils.random(2.2, 5), blink)
      }
      nextBlink = gsap.delayedCall(2.5, blink)

      // After a while without activity he falls asleep; any movement wakes him up.
      const zzz = gsap.timeline({ paused: true, repeat: -1 }).fromTo(
        '#m-zzz text',
        { autoAlpha: 0, x: 0, y: 0 },
        { keyframes: { autoAlpha: [0, 1, 0], x: [0, 5, 10], y: [0, -12, -24] }, duration: 2.4, ease: 'none', stagger: 0.8 },
      )
      const sleep = () => {
        if (openRef.current) return void idle.restart(true)
        asleep = true
        nextBlink?.kill()
        gsap.to('#m-eyes', { scaleY: 0.12, transformOrigin: '50% 50%', duration: 0.7, ease: 'power2.inOut' })
        gsap.to(float, { timeScale: 0.4, duration: 1 })
        gsap.set('#m-zzz', { autoAlpha: 1 })
        zzz.restart()
      }
      const idle = gsap.delayedCall(25, sleep)
      const wake = () => {
        idle.restart(true)
        if (!asleep) return
        asleep = false
        zzz.pause(0)
        gsap.set('#m-zzz', { autoAlpha: 0 })
        gsap.to(float, { timeScale: 1, duration: 0.3 })
        gsap.timeline()
          .to('#m-eyes', { scaleY: 1.3, transformOrigin: '50% 50%', duration: 0.12 })
          .to('#m-eyes', { scaleY: 1, duration: 0.35, ease: 'back.out(3)' })
        gsap.fromTo(svg.current, { y: 0 }, { y: -12, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1 })
        nextBlink = gsap.delayedCall(2, blink)
        if (!wokenOnce) {
          wokenOnce = true
          say.current({ text: '¡Uy! Me había quedado frito. ¿Seguimos?' })
        }
      }
      const activity = ['pointermove', 'scroll', 'keydown', 'touchstart'] as const
      activity.forEach((type) => window.addEventListener(type, wake, { passive: true }))

      // Pupils follow the cursor within a small radius.
      const eyeX = gsap.quickTo('#m-pupils', 'x', { duration: 0.4, ease: 'power3.out' })
      const eyeY = gsap.quickTo('#m-pupils', 'y', { duration: 0.4, ease: 'power3.out' })
      const onMove = (e: PointerEvent) => {
        const box = svg.current?.getBoundingClientRect()
        if (!box) return
        const dx = e.clientX - (box.left + box.width / 2)
        const dy = e.clientY - (box.top + box.height / 2)
        const len = Math.hypot(dx, dy) || 1
        eyeX((dx / len) * 2.2)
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
      .to('#m-arm-r', { rotation: -55, svgOrigin: ARM_R, duration: 0.25, ease: 'power2.out' })
      .to('#m-arm-r', { rotation: -25, svgOrigin: ARM_R, duration: 0.18, yoyo: true, repeat: 3, ease: 'sine.inOut' })
      .to('#m-arm-r', { rotation: 0, svgOrigin: ARM_R, duration: 0.35, ease: 'back.out(2)' })
  })

  const point = contextSafe((target: Element) => {
    const box = svg.current?.getBoundingClientRect()
    if (!box || reduce.current) return
    const t = target.getBoundingClientRect()
    const px = box.left + (ARM_L.x / 120) * box.width
    const py = box.top + (ARM_L.y / 112) * box.height
    const angle = (Math.atan2(t.top + t.height / 2 - py, t.left + t.width / 2 - px) * 180) / Math.PI
    // The tentacle rests pointing at 180°; keep it within a believable reach.
    const rotation = gsap.utils.clamp(-45, 110, gsap.utils.wrap(-180, 180, angle - 180))
    gsap.timeline()
      .to('#m-arm-l', { rotation, svgOrigin: `${ARM_L.x} ${ARM_L.y}`, duration: 0.45, ease: 'back.out(2)' })
      .to('#m-arm-l', { rotation: 0, svgOrigin: `${ARM_L.x} ${ARM_L.y}`, duration: 0.5, ease: 'power2.inOut' }, '+=3.2')
  })

  const shake = contextSafe(() => {
    if (reduce.current) return
    gsap.fromTo('.mascot-figure', { x: -3 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.3)' })
  })

  const openRef = useRef(open)
  openRef.current = open

  // Kept in a ref so the listeners below are attached once and always call the latest version.
  const say = useRef<(message: MascotMessage) => void>(() => {})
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
    const onSay = (e: Event) => say.current((e as CustomEvent<MascotMessage>).detail)
    window.addEventListener(MASCOT_EVENT, onSay)
    return () => window.removeEventListener(MASCOT_EVENT, onSay)
  }, [])

  // Greeting once per visit, then one comment per section.
  useEffect(() => {
    let greeted = false
    try {
      greeted = sessionStorage.getItem('mascot-greeted') === '1'
    } catch {
      // storage blocked: greet every time
    }
    const timer = greeted
      ? undefined
      : setTimeout(() => {
          try {
            sessionStorage.setItem('mascot-greeted', '1')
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
    const footer = document.querySelector('.bwf')
    const hops: ReturnType<typeof setTimeout>[] = []
    const goodbye = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        goodbye.disconnect()
        const word = footer?.querySelector('.bwf-word') ?? footer
        say.current({ text: '¡Gracias por pasarte! Si te animas, el formulario está justo arriba.', target: word })
        waveRef.current()
        if (reduce.current) return
        footer?.querySelectorAll('.bwf-l').forEach((letter, i) => {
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
      gsap.set('#m-smile', { autoAlpha: 0 })
      gsap.set('#m-mouth', { autoAlpha: 1 })
      gsap.fromTo('#m-mouth', { scaleY: 0.3 }, { scaleY: 1, transformOrigin: '50% 50%', duration: 0.12, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    },
    { scope: root, dependencies: [talking], revertOnUpdate: true },
  )

  useEffect(() => () => clearTimeout(hideTimer.current), [])

  return (
    <div className="mascot" ref={root}>
      {bubble && !open && (
        <button type="button" className={`mascot-bubble is-${bubble.mood}`} onClick={onToggle}>
          {bubble.text}
        </button>
      )}
      <p className="sr-only" aria-live="polite">{bubble && !open ? bubble.text : ''}</p>
      <button
        type="button"
        className={open ? 'mascot-btn is-open' : 'mascot-btn'}
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="orb-panel"
        aria-label={open ? `Cerrar chat con ${name}` : `Abrir chat con ${name}`}
      >
        <span className="mascot-figure">
          <MascotArt ref={svg} />
        </span>
      </button>
    </div>
  )
}

/** Polbo's drawing. Ids are scoped by the component's GSAP context. */
export function MascotArt({ ref, className }: { ref?: React.Ref<SVGSVGElement>; className?: string }) {
  return (
    <svg ref={ref} className={className} viewBox="0 0 120 112" aria-hidden="true" focusable="false">
      <g id="m-legs" fill="none" stroke="#ff7a1a" strokeWidth="7" strokeLinecap="round">
        <path d="M44 84q-7 9-3 17q3 5 8 2" /><path d="M54 86q-3 9 1 16" /><path d="M66 86q3 9-1 16" /><path d="M76 84q7 9 3 17q-3 5-8 2" />
      </g>
      <g fill="none" stroke="#ff7a1a" strokeWidth="7" strokeLinecap="round">
        <path id="m-arm-l" d="M36 58C26 61 15 59 11 51C9 46 14 43 17 47" />
        <path id="m-arm-r" d="M84 58C94 61 105 59 109 51C111 46 106 43 103 47" />
      </g>
      <ellipse cx="60" cy="42" rx="30" ry="28" fill="#ff7a1a" />
      <ellipse cx="49" cy="27" rx="10" ry="5.5" fill="#ff9a4d" />
      <circle cx="79" cy="33" r="3" fill="#e8650a" /><circle cx="39" cy="45" r="2.4" fill="#e8650a" /><circle cx="73" cy="21" r="2" fill="#e8650a" />
      <rect x="37" y="80" width="46" height="6" rx="3" fill="#8e8e93" />
      <rect x="42" y="60" width="36" height="22" rx="4" fill="#2c2c2e" />
      <rect x="47" y="65" width="12" height="2.5" rx="1.2" fill="#ff7a1a" /><rect x="47" y="70" width="20" height="2.5" rx="1.2" fill="#a1a1a6" /><rect x="47" y="75" width="15" height="2.5" rx="1.2" fill="#a1a1a6" />
      <ellipse cx="45" cy="81" rx="5" ry="3.5" fill="#ff7a1a" /><ellipse cx="75" cy="81" rx="5" ry="3.5" fill="#ff7a1a" />
      <g id="m-eyes">
        <circle cx="48" cy="40" r="7.5" fill="#fff" /><circle cx="72" cy="40" r="7.5" fill="#fff" />
        <g id="m-pupils">
          <circle cx="49.5" cy="41" r="3.8" fill="#1c1c1e" /><circle cx="73.5" cy="41" r="3.8" fill="#1c1c1e" />
          <circle cx="50.8" cy="39.6" r="1.2" fill="#fff" /><circle cx="74.8" cy="39.6" r="1.2" fill="#fff" />
        </g>
      </g>
      <path id="m-smile" d="M54 52q6 5 12 0" fill="none" stroke="#7a2e00" strokeWidth="2.4" strokeLinecap="round" />
      <ellipse id="m-mouth" cx="60" cy="54" rx="3.4" ry="3" fill="#7a2e00" opacity="0" />
      <g id="m-zzz" fill="#a1a1a6" fontWeight="700" fontFamily="var(--font-poppins), sans-serif" opacity="0">
        <text x="96" y="20" fontSize="11">z</text>
        <text x="96" y="20" fontSize="14">z</text>
        <text x="96" y="20" fontSize="17">Z</text>
      </g>
    </svg>
  )
}
