import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import Picture from '../components/Picture'
import Closing from '../components/Closing'
import { getProject, projectsData } from '../data/projectsData'
import { caseStudies } from '../data/caseStudies'
import { getService, servicePath } from '../data/services'
import NotFound from './NotFound'

const studied = projectsData.filter((p) => caseStudies[p.slug])

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)
  const study = caseStudies[slug]
  if (!project || !study) return <NotFound />
  const next = studied[(studied.indexOf(project) + 1) % studied.length]
  const path = `/projects/${slug}`
  return <>
    <SEO path={path} />
    <section className="contours">
      <div className="shell pb-10 pt-24 sm:pb-14 sm:pt-32">
        <Breadcrumbs path={path} />
        <div className="mt-6 grid gap-7 sm:mt-8 lg:grid-cols-[1.3fr_.7fr] lg:items-end lg:gap-16">
          <div><h1 className="h-page">{project.title}</h1><p className="lede mt-5 max-w-2xl">{study.summary}</p></div>
          <div className="lg:justify-self-end"><a href={project.link} target="_blank" rel="noopener noreferrer" data-track={`project_${slug}`} className="btn-primary">Visit the live site <ArrowUpRight size={18} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a></div>
        </div>
      </div>
    </section>
    <div className="shell"><div className="overflow-hidden rounded-panel border bg-tint shadow-frame"><Picture project={project} priority sizes="(min-width: 1280px) 76rem, 100vw" className="aspect-video w-full object-cover object-top" /></div></div>

    <section className="band">
      <div className="shell grid gap-14 lg:grid-cols-[1.3fr_.7fr] lg:gap-20">
        <div>
          <h2 className="h-section !text-3xl">The brief</h2><p className="mt-5 text-lg leading-8 text-[#33435C]">{study.challenge}</p>
          <h2 className="h-section mt-14 !text-3xl">Our approach</h2><ul className="mt-6 divide-y border-y">{study.approach.map((x) => <li key={x} className="py-5 text-lg leading-8 text-[#33435C]">{x}</li>)}</ul>
          {study.note && <p className="mt-8 rounded-xl bg-tint p-5 leading-7 text-[#33435C]">{study.note}</p>}
        </div>
        <aside aria-label="Project facts" className="panel self-start p-6 sm:p-8">
          <dl className="space-y-6">
            <div><dt className="text-sm text-muted">Industry</dt><dd className="mt-1 font-semibold">{project.industry}</dd></div>
            <div><dt className="text-sm text-muted">Year</dt><dd className="mt-1 font-semibold">{project.year}</dd></div>
            <div><dt className="text-sm text-muted">Built with</dt><dd className="mt-1 font-semibold">{project.tech.join(', ')}</dd></div>
            <div><dt className="text-sm text-muted">What it includes</dt><dd><ul className="mt-3 space-y-2.5">{study.features.map((f) => <li key={f} className="flex gap-2.5"><Check size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-electric" />{f}</li>)}</ul></dd></div>
            <div><dt className="text-sm text-muted">Related services</dt><dd><ul className="mt-2 space-y-1">{study.services.map((s) => <li key={s}><Link to={servicePath(s)} className="link-arrow min-h-8">{getService(s).title}</Link></li>)}</ul></dd></div>
          </dl>
        </aside>
      </div>
    </section>

    <section><div className="shell py-12 sm:py-16"><Link to={`/projects/${next.slug}`} className="group flex flex-col justify-between gap-6 sm:flex-row sm:items-center"><span><span className="text-muted">Next project</span><span className="h-section mt-1 block transition group-hover:text-electric">{next.title}</span></span><ArrowRight size={36} aria-hidden="true" className="text-electric transition duration-300 group-hover:translate-x-2" /></Link></div></section>
    <Closing />
  </>
}
