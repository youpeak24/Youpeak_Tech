import { serviceGroups, services } from '../data/services'
import ServiceCard from './ServiceCard'

/** All nine services in their three groups. Used on the home page and the services page. */
export default function ServiceGroups() {
  return (
    <div className="space-y-10 sm:space-y-12">
      {serviceGroups.map((g) => (
        <section key={g.id} aria-labelledby={`group-${g.id}`} className="grid gap-6 lg:grid-cols-[15rem_1fr] lg:gap-10 [&+section]:pt-10 sm:[&+section]:pt-12">
          <div className="lg:pt-6"><h3 id={`group-${g.id}`} className="font-display text-2xl font-semibold tracking-[-0.02em]">{g.title}</h3><p className="mt-2 max-w-sm leading-7 text-muted">{g.text}</p></div>
          <ul className="rise grid gap-4 sm:grid-cols-2 md:grid-cols-3">{services.filter((s) => s.group === g.id).map((s) => <li key={s.slug}><ServiceCard service={s} /></li>)}</ul>
        </section>
      ))}
    </div>
  )
}
