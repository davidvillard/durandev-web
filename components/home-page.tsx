import { SiteHeader } from '@/components/home/site-header'
import { Hero } from '@/components/home/hero'
import { Services } from '@/components/home/services'
import { WorkIndex } from '@/components/home/work-index'
import { ProcessPath } from '@/components/home/process-path'
import { AboutStack } from '@/components/home/about-stack'
import { FaqPanel } from '@/components/home/faq-panel'
import { SiteFooter } from '@/components/closing'
import { ToolsMarquee } from '@/components/tools-marquee'
import { LeadFunnel } from '@/components/lead-funnel'
import { SectionTracker } from '@/components/section-tracker'
import { Chatbot } from '@/components/chatbot'
import { MotionSystem } from '@/components/motion-system'
import { Cursor } from '@/components/cursor'

export function HomePage() {
  return (
    <div className="v-page">
      <SiteHeader />
      <main id="top">
        <Hero />
        <Services />
        <ToolsMarquee />
        <WorkIndex />
        <ProcessPath />
        <AboutStack />
        <FaqPanel />
        <LeadFunnel />
        <SectionTracker />
      </main>
      <SiteFooter />
      <Chatbot />
      <MotionSystem />
      <Cursor />
    </div>
  )
}
