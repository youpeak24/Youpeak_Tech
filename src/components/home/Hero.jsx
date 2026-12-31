import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { projectsData } from '../../data/projectsData'
import { caseStudies } from '../../data/caseStudies'
import { officeNow } from '../../lib/officeHours'
import Stage3D from '../Stage3D'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="shell relative grid items-center gap-8 pb-12 pt-24 sm:pt-32 lg:min-h-[min(100svh,54rem)] lg:grid-cols-[1.08fr_.92fr] lg:pb-16 lg:pt-24">
        <div className="relative z-10">
          <h1 className="h-display max-w-[13ch] sm:max-w-[15ch]">Building Digital Experiences That Move Businesses Forward.</h1>
          <p className="lede mt-5 max-w-[34rem] sm:mt-6">We transform business ideas into powerful digital products through modern web development, custom software, mobile applications and intelligent automation.</p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row">
            <Link to="/contact" data-track="hero_enquiry" className="btn-primary">Start Your Project <ArrowRight size={18} className="nudge" aria-hidden="true" /></Link>
            <Link to="/services" data-track="hero_services" className="btn-outline">Explore Our Services</Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <Stage3D scene="globe" poster="/3d/globe" width={1000} height={1000} priority sizes="(min-width: 1024px) 46rem, 100vw" className="mx-auto aspect-square w-full max-w-[21rem] sm:max-w-none lg:-mr-24 lg:ml-[-2rem] lg:w-auto" />
          <ProjectBoard />
        </div>
      </div>
    </section>
  )
}

/** The floating dashboard. It shows the real portfolio and office hours, not made-up metrics. */
function ProjectBoard() {
  const live = projectsData.filter((p) => p.status === 'Live')
  const next = projectsData.length - live.length
  return (
    <div className="relative border bg-white/95 mx-auto -mt-16 w-full max-w-[24rem] rounded-panel p-5 shadow-card sm:shadow-frame sm:absolute sm:-bottom-2 sm:left-0 sm:mt-0 sm:w-[21rem] lg:bottom-0 lg:left-8 xl:bottom-6 xl:-left-6">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="font-display text-base font-semibold">Project board</h2>
        <p className="text-sm text-muted">{live.length} live, {next} in progress</p>
      </div>
      <ul className="mt-3 divide-y">
        {live.filter((p) => caseStudies[p.slug]).slice(0, 4).map((p) => (
          <li key={p.slug}>
            <Link to={`/projects/${p.slug}`} className="flex min-h-11 items-center justify-between gap-3 text-[0.95rem] transition hover:text-electric">
              <span className="flex items-center gap-3"><span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-500" />{p.title}</span>
              <span className="text-sm text-muted">{p.industry}</span>
            </Link>
          </li>
        ))}
      </ul>
      <OfficeClock />
    </div>
  )
}

function OfficeClock() {
  const [now, setNow] = useState(null)
  useEffect(() => {
    const tick = () => setNow(officeNow())
    const first = requestAnimationFrame(tick)
    const id = setInterval(tick, 20000)
    return () => { cancelAnimationFrame(first); clearInterval(id) }
  }, [])
  return (
    <p className="mt-3 flex flex-wrap items-center justify-between gap-x-4 border-t pt-3 text-sm text-muted">
      <span>Bangalore office</span>
      <span className="tabular-nums">{now ? `${now.time} IST, ${now.open ? 'open now' : 'closed now'}` : 'Mon to Sat, 9 to 6'}</span>
    </p>
  )
}
