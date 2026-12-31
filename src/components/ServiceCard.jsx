import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { servicePath } from '../data/services'

function tilt(e) {
  if (e.pointerType !== 'mouse') return
  const box = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - box.left) / box.width - 0.5) * 9}deg`)
  e.currentTarget.style.setProperty('--rx', `${(0.5 - (e.clientY - box.top) / box.height) * 9}deg`)
}
function flat(e) {
  e.currentTarget.style.setProperty('--ry', '0deg')
  e.currentTarget.style.setProperty('--rx', '0deg')
}

export default function ServiceCard({ service, as: Heading = 'h4' }) {
  return (
    <article className="tilt group relative grid h-full grid-cols-[4.5rem_1fr] gap-x-4 rounded-panel border bg-white p-5 transition-shadow sm:flex sm:flex-col sm:p-6 hover:shadow-lift" onPointerMove={tilt} onPointerLeave={flat}>
      <img src={`/3d/${service.slug}-480.webp`} alt="" width="480" height="480" loading="lazy" decoding="async" className="tilt-pop row-span-2 h-[4.5rem] w-[4.5rem] sm:-ml-3 sm:-mt-2 sm:h-32 sm:w-32" />
      <Heading className="h-sub sm:mt-3">
        <Link to={servicePath(service.slug)} className="after:absolute after:inset-0 after:rounded-panel">{service.title}</Link>
      </Heading>
      <p className="mt-1 leading-7 sm:mt-2 sm:flex-1 text-muted">{service.text}</p>
      <ArrowRight size={20} aria-hidden="true" className="mt-5 hidden text-electric sm:block transition duration-300 ease-out group-hover:translate-x-1.5" />
    </article>
  )
}
