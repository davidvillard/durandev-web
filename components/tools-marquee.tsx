'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const tools = [
  { name: 'Next.js', logo: 'https://svgl.app/library/nextjs_icon_dark.svg' },
  { name: 'React', logo: 'https://svgl.app/library/react_dark.svg' },
  { name: 'TypeScript', logo: 'https://svgl.app/library/typescript.svg' },
  { name: 'WordPress', logo: 'https://svgl.app/library/wordpress.svg' },
  { name: 'WooCommerce', logo: '' },
  { name: 'Figma', logo: 'https://svgl.app/library/figma.svg' },
  { name: 'Docker', logo: 'https://svgl.app/library/docker.svg' },
  { name: 'GSAP', logo: '' },
  { name: 'Three.js', logo: 'https://svgl.app/library/threejs-light.svg' },
]

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="marquee-row" aria-hidden={hidden || undefined}>
      {tools.map(({ name, logo }) => (
        <li key={name}>
          {logo && <img src={logo} alt="" loading="lazy" width={26} height={26} />}
          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
}

/** Endless strip of tools; scrolling speeds it up and scrolling up turns it around. */
export function ToolsMarquee() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        root.current!.classList.add('is-running')
        const loop = gsap.to('.marquee-track', { xPercent: -50, ease: 'none', duration: 32, repeat: -1 })
        let direction = 1
        ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            if (self.direction !== direction) direction = self.direction
            const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(self.getVelocity()) / 250)
            gsap.timeline()
              .to(loop, { timeScale: boost * direction, duration: 0.2, overwrite: true })
              .to(loop, { timeScale: direction, duration: 1.2, ease: 'power2.out' })
          },
        })
        return () => root.current?.classList.remove('is-running')
      })
    },
    { scope: root },
  )

  return (
    <section className="marquee" aria-label="Herramientas y tecnologías" ref={root}>
      <span className="marquee-label">HERRAMIENTAS</span>
      <div className="marquee-window">
        <div className="marquee-track">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  )
}
