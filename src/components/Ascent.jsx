import { useCallback, useRef } from 'react'
import { processSteps } from '../data/process'
import { useScrollProgress } from '../lib/useScrollProgress'

// Height of each step on the ridge, in px from the top. Launch is the summit.
const Y = [252, 214, 172, 130, 86, 34, 66]
const ridge = Y.map((y, i) => (i === 0 ? `M0 ${y}` : `L${i * 100 - 58} ${(Y[i - 1] + y) / 2 - (i % 2 ? 20 : -8)} L${i * 100 - 32} ${(Y[i - 1] + y) / 2 + (i % 2 ? 6 : -14)} L${i * 100} ${y}`)).join(' ') + ' L640 48 L668 84 L700 70'

/** The development process as a climb. Without JavaScript or with reduced motion the full route is shown. */
export default function Ascent() {
  const ref = useRef(null)
  const line = useRef(null)
  const rail = useRef(null)
  const dots = useRef([])
  useScrollProgress(ref, useCallback((v) => {
    if (line.current) line.current.style.strokeDashoffset = String(1 - v)
    if (rail.current) rail.current.style.transform = `scaleY(${v})`
    dots.current.forEach((dot, i) => { if (dot) dot.dataset.on = String(v >= i / processSteps.length - 0.001) })
  }, []), { start: 'top 75%', end: 'bottom 85%' })

  return (
    <div ref={ref} className="relative">
      <svg aria-hidden="true" viewBox="0 0 700 290" preserveAspectRatio="none" className="absolute left-[7px] top-[7px] hidden h-[290px] w-full lg:block">
        <defs><linearGradient id="ridge-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2563EB" stopOpacity=".14" /><stop offset="1" stopColor="#2563EB" stopOpacity="0" /></linearGradient></defs>
        <path d={`${ridge} L700 290 L0 290 Z`} fill="url(#ridge-fill)" />
        <path d={ridge} fill="none" stroke="#A9BBD3" strokeOpacity=".8" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        <path ref={line} d={ridge} pathLength="1" strokeDasharray="1" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <span aria-hidden="true" className="absolute bottom-4 left-[7px] top-2 w-0.5 bg-line lg:hidden"><span ref={rail} className="block h-full w-full origin-top bg-electric" /></span>
      <ol className="grid gap-7 sm:gap-9 lg:grid-cols-7 lg:gap-0">
        {processSteps.map((s, i) => (
          <li key={s.n} className="relative pl-9 lg:pl-0 lg:pr-5 lg:pt-[var(--y)]" style={{ '--y': `${Y[i]}px` }}>
            <span ref={(el) => { dots.current[i] = el }} data-on="true" aria-hidden="true" className="absolute left-0 top-1.5 block h-4 w-4 rounded-full border-2 border-[#A9BBD3] bg-white transition duration-500 data-[on=true]:border-electric data-[on=true]:bg-electric lg:relative lg:top-0" />
            <p className="text-sm font-semibold tabular-nums text-electric lg:mt-5">{s.n}</p>
            <h3 className="h-sub mt-1">{s.title}</h3>
            <p className="mt-2 max-w-md text-[0.95rem] leading-6 text-muted">{s.text}</p>
            <p className="mt-2 max-w-md text-[0.95rem] font-medium leading-6"><span className="sr-only">Result: </span>{s.output}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}
