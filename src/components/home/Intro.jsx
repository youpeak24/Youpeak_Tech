import { useCallback, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useScrollProgress } from '../../lib/useScrollProgress'
import Stage3D from '../Stage3D'

const points = [
  ['How we work', 'We agree on the result first. Features, screens and technology follow from it.'],
  ['What we know', 'Web, software, mobile, design, commerce and automation, handled by one team that talks to each other.'],
  ['Where we are heading', 'Simple, modern technology that a growing business can run without a large IT department.'],
  ['What you get', 'A working product, plain documentation and people who still answer after launch.'],
]

export default function Intro() {
  const ref = useRef(null)
  const progress = useRef(1)
  useScrollProgress(ref, useCallback((v) => { progress.current = v }, []), { start: 'top 85%', end: 'top 15%' })
  return (
    <section ref={ref} className="band overflow-hidden">
      <div className="shell grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
        <Stage3D scene="peak" progress={progress} poster="/3d/peak" width={1000} height={1000} className="mx-auto aspect-square w-full max-w-[19rem] sm:max-w-[28rem] lg:max-w-[34rem]" />
        <div>
          <h2 className="h-section">Technology with a Purpose.</h2>
          <p className="lede mt-6">Youpeak Tech is a Bangalore company that turns business requirements into digital products people can use. We keep the technology simple enough to maintain and the reasons for it clear.</p>
          <dl className="mt-9 divide-y border-y">
            {points.map(([t, d]) => <div key={t} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6"><dt className="font-semibold">{t}</dt><dd className="leading-7 text-muted">{d}</dd></div>)}
          </dl>
          <Link to="/about" className="link-arrow mt-8">More about the company <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
