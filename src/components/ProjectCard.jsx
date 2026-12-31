import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../data/caseStudies'
import Picture from './Picture'

export function Status({ value }) {
  const live = value === 'Live'
  return <span className="inline-flex items-center gap-2 text-sm font-medium"><span aria-hidden="true" className={`h-2 w-2 rounded-full ${live ? 'bg-emerald-500' : 'bg-amber-500'}`} />{live ? 'Live' : 'Coming soon'}</span>
}

export default function ProjectCard({ project, as: Heading = 'h2', priority = false }) {
  const study = Boolean(caseStudies[project.slug])
  return (
    <article className="group flex h-full flex-col">
      <div className="overflow-hidden rounded-panel border bg-tint">
        <Picture project={project} priority={priority} sizes="(min-width: 1024px) 38rem, (min-width: 640px) 50vw, 100vw" className="aspect-video w-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.03]" />
      </div>
      <div className="mt-5 flex items-center justify-between gap-4 text-sm text-muted"><span>{project.industry}</span><Status value={project.status} /></div>
      <Heading className="h-sub mt-2 !text-2xl">{project.title}</Heading>
      <p className="mt-2 flex-1 leading-7 text-muted">{project.desc}</p>
      <p className="mt-3 text-sm text-muted"><span className="font-semibold text-midnight">Built with</span> {project.tech.join(', ')}</p>
      {(study || project.link) && <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {study && <Link to={`/projects/${project.slug}`} className="link-arrow py-1.5">Case study<span className="sr-only">: {project.title}</span> <ArrowRight size={17} aria-hidden="true" /></Link>}
        {project.link && <a href={project.link} target="_blank" rel="noopener noreferrer" className="link-arrow py-1.5">Visit site<span className="sr-only">: {project.title} (opens in a new tab)</span> <ArrowUpRight size={17} aria-hidden="true" /></a>}
      </div>}
    </article>
  )
}
