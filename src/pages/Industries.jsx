import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageIntro from '../components/PageIntro'
import Picture from '../components/Picture'
import Closing from '../components/Closing'
import { industries } from '../data/industries'
import { getProject } from '../data/projectsData'
import { getService, servicePath } from '../data/services'

export default function Industries() {
  return <>
    <SEO path="/industries" />
    <PageIntro path="/industries" title="Industries we build for" text="Every sector has its own journey from first visit to finished job. These are the ones we plan for, with our own projects shown where we have them.">
      <nav aria-label="Industries on this page" className="mt-7 flex flex-wrap gap-2 sm:mt-9">{industries.map((i) => <a key={i.slug} href={`#${i.slug}`} className="inline-flex min-h-11 items-center rounded-xl border bg-white px-4 font-medium transition hover:border-electric hover:text-electric">{i.title}</a>)}</nav>
    </PageIntro>
    <div className="shell divide-y">{industries.map((i) => <Industry key={i.slug} {...i} />)}</div>
    <Closing title="Working in one of these fields?" text="Tell us how the work runs today. We will point out where software would help, and where it would not." />
  </>
}

function Industry({ slug, title, text, flow, builds, projects, services }) {
  const lead = projects[0] && getProject(projects[0])
  return (
    <section id={slug} className="grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:gap-20 lg:py-24">
      <div>
        <h2 className="h-section">{title}</h2>
        <p className="lede mt-5">{text}</p>
        <h3 className="mt-8 font-semibold">What we can build</h3>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-7 text-muted marker:text-electric">{builds.map((b) => <li key={b}>{b}</li>)}</ul>
        <p className="mt-7 flex flex-wrap gap-x-6 gap-y-1">{services.map((s) => <Link key={s} to={servicePath(s)} className="link-arrow min-h-10">{getService(s).title} <ArrowRight size={17} aria-hidden="true" /></Link>)}</p>
      </div>
      <div className="self-center">
        <Journey steps={flow} label={`${title} customer journey`} />
        {lead ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-[13rem_1fr] sm:items-center">
            <div className="overflow-hidden rounded-xl border"><Picture project={lead} sizes="(min-width: 640px) 13rem, 100vw" className="aspect-video w-full object-cover object-top" /></div>
            <div><p className="font-semibold">Our work here</p><p className="mt-1 leading-7 text-muted">{projects.map((p) => { const x = getProject(p); return `${x.title}${x.status === 'Live' ? '' : ' (coming soon)'}` }).join(', ')}</p><Link to={lead.link ? `/projects/${lead.slug}` : '/projects'} className="link-arrow mt-1 min-h-10">See {lead.title} <ArrowRight size={17} aria-hidden="true" /></Link></div>
          </div>
        ) : <p className="mt-6 leading-7 text-muted">We have not published a {title.toLowerCase()} project yet. Ask us how we would approach yours.</p>}
      </div>
    </section>
  )
}

/** The journey a product supports in this sector, drawn as a climbing path. */
function Journey({ steps, label }) {
  return (
    <figure className="contours overflow-hidden rounded-panel border bg-white p-4 sm:p-8">
      <figcaption className="sr-only">{label}</figcaption>
      <ol className="relative grid grid-cols-4">
        <svg aria-hidden="true" viewBox="0 0 400 120" preserveAspectRatio="none" className="absolute inset-x-0 top-2 h-[7.5rem] w-full"><path d="M0 104 L36 96 L54 104 L100 72 L142 62 L158 70 L200 40 L238 34 L256 44 L300 8 L346 26 L400 18" fill="none" stroke="#2563EB" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" /></svg>
        {steps.map((s, i) => <li key={s} className="relative pr-1.5" style={{ paddingTop: `${6.5 - i * 2}rem`, paddingBottom: `${i * 2}rem` }}><span aria-hidden="true" className="block h-4 w-4 rounded-full border-2 border-white bg-electric ring-2 ring-electric/25" /><span className="mt-3 block text-[0.8125rem] leading-[1.15rem] sm:text-base sm:leading-6">{s}</span></li>)}
      </ol>
    </figure>
  )
}
