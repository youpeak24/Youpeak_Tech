import { Suspense } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import Hero from '../components/home/Hero'
import Intro from '../components/home/Intro'
import TechMap from '../components/home/TechMap'
import ProjectCarousel from '../components/home/ProjectCarousel'
import ServiceGroups from '../components/ServiceGroups'
import Ascent from '../components/Ascent'
import ArticleCard from '../components/ArticleCard'
import Faq from '../components/Faq'
import EnquiryForm from '../components/EnquiryForm'
import { advantages } from '../data/process'
import { articles } from '../data/articles'
import { company, whatsappLink } from '../data/company'
import { companyFaqs } from '../data/faqs'
import { industries } from '../data/industries'
import { getProject } from '../data/projectsData'

export default function Home() {
  return <>
    <SEO path="/" />
    <Hero />
    <Intro />

    <section className="band">
      <div className="shell">
        <div className="mb-10 max-w-2xl lg:mb-20"><h2 className="h-section">Nine services, one team</h2><p className="lede mt-5">Use us for a single piece of work or for the whole product, from the first sketch to the server it runs on.</p></div>
        <ServiceGroups />
      </div>
    </section>

    <TechMap />

    <section className="band overflow-hidden">
      <div className="shell flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl"><h2 className="h-section">Work you can visit</h2><p className="lede mt-5">Six live projects. Read how each one came together, then open the site and judge for yourself.</p></div>
        <Link to="/projects" className="link-arrow shrink-0">All projects <ArrowRight size={18} aria-hidden="true" /></Link>
      </div>
      <Suspense fallback={null}><ProjectCarousel /></Suspense>
    </section>

    <section className="band">
      <div className="shell grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start"><h2 className="h-section">Industries we build for</h2><p className="lede mt-5">Where we have relevant work, we show it. Where we do not yet, we say so.</p><Link to="/industries" className="link-arrow mt-7">See how we approach each one <ArrowRight size={18} aria-hidden="true" /></Link></div>
        <ul className="divide-y border-y">
          {industries.map((i) => (
            <li key={i.slug}><Link to={`/industries#${i.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[13rem_1fr_auto] sm:items-baseline sm:gap-6">
              <span className="font-display text-xl font-semibold tracking-[-0.015em] transition group-hover:text-electric">{i.title}</span>
              <span className="text-muted">{i.projects.length ? i.projects.map((p) => getProject(p).title).join(', ') : 'No published project yet'}</span>
              <ArrowRight size={19} aria-hidden="true" className="hidden self-center text-electric transition duration-300 group-hover:translate-x-1 sm:block" />
            </Link></li>
          ))}
        </ul>
      </div>
    </section>

    <section className="band">
      <div className="shell">
        <h2 className="h-section max-w-2xl">Why businesses choose us</h2>
        <dl className="mt-9 grid gap-x-14 gap-y-8 sm:mt-12 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((a) => <div key={a.title} className="border-t-2 border-midnight pt-5"><dt className="h-sub">{a.title}</dt><dd className="mt-2 leading-7 text-muted">{a.text}</dd></div>)}
        </dl>
      </div>
    </section>

    <section className="band overflow-hidden">
      <div className="shell"><div className="mb-10 max-w-2xl lg:mb-6"><h2 className="h-section">From first call to summit</h2><p className="lede mt-5">Seven stages, each with something you can see and approve before the next begins.</p></div><Ascent /></div>
    </section>

    <section className="band">
      <div className="shell grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div><h2 className="h-section">Insights</h2><p className="lede mt-5">Guides and comparisons for people deciding what to build, and how.</p><Link to="/insights" className="link-arrow mt-7">All insights <ArrowRight size={18} aria-hidden="true" /></Link></div>
        <div className="border-b">{articles.slice(0, 4).map((a) => <ArticleCard key={a.slug} article={a} />)}</div>
      </div>
    </section>

    <section className="band"><div className="shell grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><h2 className="h-section">Questions about Youpeak Tech</h2><Faq items={companyFaqs} /></div></section>

    <section id="enquiry" className="band">
      <div className="shell grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <div><h2 className="h-section">Let&apos;s Build Something Exceptional.</h2><p className="lede mt-5">Describe the project in your own words. We read every enquiry and reply during business hours.</p>
          <ul className="mt-7 text-lg text-electric"><li><a href={company.phoneTel} className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline">{company.phoneDisplay}</a></li><li><a href={company.emailMailto} className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline">{company.email}</a></li><li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline">Message us on WhatsApp</a></li></ul>
        </div>
        <EnquiryForm />
      </div>
    </section>
  </>
}
