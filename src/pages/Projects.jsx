import SEO from '../components/SEO'
import PageIntro from '../components/PageIntro'
import ProjectCard from '../components/ProjectCard'
import Closing from '../components/Closing'
import { projectsData } from '../data/projectsData'

export default function Projects() {
  const live = projectsData.filter((p) => p.status === 'Live')
  const next = projectsData.filter((p) => p.status !== 'Live')
  return <>
    <SEO path="/projects" />
    <PageIntro path="/projects" title="Projects you can open and use" text={`${projectsData.length} websites and platforms built by Youpeak Tech. ${live.length} are live today, and each of those has a short case study.`} />
    <section className="band"><div className="shell"><h2 className="h-section">Live now</h2><div className="mt-9 grid gap-x-10 gap-y-12 sm:mt-12 sm:gap-y-16 sm:grid-cols-2">{live.map((p, i) => <ProjectCard key={p.slug} project={p} as="h3" priority={i < 2} />)}</div></div></section>
    <section className="band"><div className="shell"><h2 className="h-section">Coming soon</h2><p className="lede mt-5 max-w-2xl">Built and waiting for launch. Links will appear here when each site goes live.</p><div className="mt-9 grid gap-x-8 gap-y-12 sm:mt-12 sm:gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{next.map((p) => <ProjectCard key={p.slug} project={p} as="h3" />)}</div></div></section>
    <Closing title="Have something like this in mind?" />
  </>
}
