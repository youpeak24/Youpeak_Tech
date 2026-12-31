import { Link, useParams } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import Stage3D from '../components/Stage3D'
import ProjectCard from '../components/ProjectCard'
import ArticleCard from '../components/ArticleCard'
import Faq from '../components/Faq'
import Closing from '../components/Closing'
import { getService, servicePath, services } from '../data/services'
import { serviceDetails } from '../data/serviceDetails'
import { getProject } from '../data/projectsData'
import { getArticle } from '../data/articles'
import { whatsappLink } from '../data/company'
import NotFound from './NotFound'

export default function ServicePage() {
  const { slug } = useParams()
  const service = getService(slug)
  if (!service) return <NotFound />
  const d = serviceDetails[slug]
  const path = servicePath(slug)
  const related = services.filter((s) => s.group === service.group && s.slug !== slug)
  return <>
    <SEO path={path} />
    <section className="contours overflow-hidden">
      <div className="shell grid items-center gap-6 pb-10 pt-24 sm:pb-14 sm:pt-32 lg:grid-cols-[1.15fr_.85fr] lg:gap-12 lg:pb-16">
        <div>
          <Breadcrumbs path={path} />
          <h1 className="mt-6 sm:mt-8"><span className="block text-lg font-semibold text-electric">{service.title}</span><span className="h-page mt-3 block">{d.headline}</span></h1>
          <p className="lede mt-6 max-w-xl">{service.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={`/contact?service=${slug}`} data-track={`service_${slug}`} className="btn-primary">Discuss your project <ArrowRight size={18} className="nudge" aria-hidden="true" /></Link>
            <a href={whatsappLink(service.title)} target="_blank" rel="noopener noreferrer" className="btn-outline">Ask on WhatsApp</a>
          </div>
        </div>
        <Stage3D key={slug} scene="glyph" name={slug} poster={`/3d/${slug}`} width={1000} height={1000} priority sizes="(min-width: 1024px) 34rem, 80vw" className="mx-auto aspect-square w-full max-w-[17rem] sm:max-w-[26rem] lg:max-w-[34rem]" />
      </div>
    </section>

    <section className="band">
      <div className="shell grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
        <div><h2 className="h-section">{d.question}</h2><p className="mt-5 text-[1.0625rem] leading-8 sm:text-xl sm:leading-9 text-[#33435C]">{d.answer}</p></div>
        <div className="panel p-6 sm:p-9"><h3 className="h-sub">What it can include</h3><ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">{service.items.map((i) => <li key={i} className="flex items-start gap-3"><Check size={19} aria-hidden="true" className="mt-0.5 shrink-0 text-electric" />{i}</li>)}</ul></div>
      </div>
      <dl className="shell mt-12 grid gap-8 lg:mt-24 lg:grid-cols-3">{d.benefits.map(([t, x]) => <div key={t} className="border-t-2 border-midnight pt-5"><dt className="h-sub">{t}</dt><dd className="mt-2 leading-7 text-muted">{x}</dd></div>)}</dl>
    </section>

    <section className="band">
      <div className="shell grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <h2 className="h-section">When this is the right fit</h2>
        <ul className="divide-y border-y">{d.useCases.map(([t, x]) => <li key={t} className="grid gap-2 py-6 sm:grid-cols-[14rem_1fr] sm:gap-8"><h3 className="h-sub">{t}</h3><p className="leading-7 text-muted">{x}</p></li>)}</ul>
      </div>
    </section>

    <section className="band">
      <div className="shell">
        <h2 className="h-section max-w-2xl">How we approach it</h2>
        <ol className="mt-9 grid gap-8 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">{d.process.map(([t, x], i) => <li key={t} className="border-t pt-5"><p className="text-sm font-semibold tabular-nums text-electric">Step {i + 1}</p><h3 className="h-sub mt-1">{t}</h3><p className="mt-2 leading-7 text-muted">{x}</p></li>)}</ol>
      </div>
    </section>

    {d.projects.length > 0 && <section className="band"><div className="shell"><h2 className="h-section max-w-2xl">Related work</h2><div className={`mt-12 grid gap-12 sm:grid-cols-2 ${d.projects.length === 3 ? 'lg:grid-cols-3 lg:gap-10' : ''}`}>{d.projects.map((p) => <ProjectCard key={p} project={getProject(p)} as="h3" />)}</div></div></section>}

    <section className="band"><div className="shell grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><h2 className="h-section">Questions we would ask too</h2><Faq items={d.faqs.map(([q, a]) => ({ q, a }))} /></div></section>

    <section className="band">
      <div className="shell grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div><h2 className="h-section !text-3xl">Read before you decide</h2><div className="mt-8 border-b">{d.insights.map((a) => <ArticleCard key={a} article={getArticle(a)} />)}</div></div>
        <div><h2 className="h-section !text-3xl">Often combined with</h2><ul className="mt-8 divide-y border-y">{related.map((s) => <li key={s.slug}><Link to={servicePath(s.slug)} className="group flex items-center gap-5 py-5"><img src={`/3d/${s.slug}-480.webp`} alt="" width="480" height="480" loading="lazy" className="h-20 w-20 shrink-0" /><span><span className="h-sub block transition group-hover:text-electric">{s.title}</span><span className="mt-1 block leading-7 text-muted">{s.text}</span></span></Link></li>)}</ul></div>
      </div>
    </section>
    <Closing title={`Talk to us about ${service.title}`} service={slug} topic={service.title} />
  </>
}
