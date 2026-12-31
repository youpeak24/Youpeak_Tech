import { useLayoutEffect, useRef, useState } from 'react'
import * as m from 'framer-motion/m'
import { projectsData, techRoles } from '../../data/projectsData'

const techs = Object.keys(techRoles).map((name) => ({ name, projects: projectsData.filter((p) => p.tech.includes(name)) })).sort((a, b) => b.projects.length - a.projects.length)
const useIsoLayout = typeof window === 'undefined' ? () => {} : useLayoutEffect

/** Choose a technology to see which real projects use it. The lines are measured from the two lists. */
export default function TechMap() {
  const [active, setActive] = useState('Firebase')
  const box = useRef(null)
  const left = useRef({})
  const right = useRef({})
  const [lines, setLines] = useState([])
  const current = techs.find((t) => t.name === active)

  useIsoLayout(() => {
    const measure = () => {
      const from = left.current[active]
      if (!box.current || !from) return
      const o = box.current.getBoundingClientRect()
      const a = from.getBoundingClientRect()
      const x1 = a.right - o.left
      const y1 = a.top + a.height / 2 - o.top
      setLines(current.projects.map((p) => {
        const b = right.current[p.slug].getBoundingClientRect()
        const x2 = b.left - o.left
        const y2 = b.top + b.height / 2 - o.top
        const bend = (x2 - x1) / 2
        return { id: p.slug, d: `M${x1} ${y1} C${x1 + bend} ${y1} ${x2 - bend} ${y2} ${x2} ${y2}` }
      }))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(box.current)
    return () => ro.disconnect()
  }, [active, current])

  return (
    <section className="band">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className="h-section">The tools behind our projects</h2>
          <p className="lede">Every technology here is in use on a project in our portfolio. Choose one to see where.</p>
        </div>
        <div ref={box} className="relative mt-9 grid gap-8 sm:mt-14 lg:grid-cols-[17rem_1fr_24rem] lg:gap-0">
          <div role="group" aria-label="Technologies" className="flex flex-wrap gap-2 lg:flex-col">
            {techs.map((t) => (
              <button key={t.name} type="button" ref={(el) => { left.current[t.name] = el }} aria-pressed={t.name === active} onClick={() => setActive(t.name)}
                className={`flex min-h-11 items-center justify-between gap-3 rounded-xl border px-4 text-left font-medium transition duration-300 ${t.name === active ? 'border-electric bg-electric text-white' : 'bg-white text-[#33435C] hover:border-electric hover:text-electric'}`}>
                {t.name}<span className="text-sm tabular-nums opacity-80" aria-label={`${t.projects.length} projects`}>{t.projects.length}</span>
              </button>
            ))}
          </div>
          <div className="self-center lg:px-14" aria-live="polite">
            <p className="font-display text-2xl font-semibold tracking-[-0.02em]">{active}</p>
            <p className="mt-2 max-w-sm leading-7 text-muted lg:bg-white/80">{techRoles[active]}</p>
          </div>
          <ul className="grid content-between gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {projectsData.map((p) => {
              const on = p.tech.includes(active)
              return <li key={p.slug} ref={(el) => { right.current[p.slug] = el }} className={`flex min-h-10 items-center justify-between gap-3 rounded-xl border px-4 text-[0.95rem] transition duration-300 ${on ? 'border-electric/50 bg-electric-soft font-medium text-midnight' : 'text-muted max-sm:hidden'}`}><span>{p.title}</span><span className="text-sm">{on ? 'uses it' : <span className="sr-only">does not use it</span>}</span></li>
            })}
          </ul>
          <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block">
            {lines.map((l) => <m.path key={`${active}-${l.id}`} d={l.d} fill="none" stroke="#2563EB" strokeWidth="1.5" strokeOpacity=".7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />)}
          </svg>
        </div>
      </div>
    </section>
  )
}
