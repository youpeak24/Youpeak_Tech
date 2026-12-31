<<<<<<< HEAD
import { ArrowUpRight } from 'lucide-react'
import SEO from '../components/SEO'
import PageIntro from '../components/PageIntro'
import Stage3D from '../components/Stage3D'
import Closing from '../components/Closing'
import { advantages } from '../data/process'
import { company } from '../data/company'

const values = [
  ['Quality', 'Dependable work that still makes sense to the next person who opens it.'],
  ['Simplicity', 'Technology that is easy to understand and easy to use.'],
  ['Transparency', 'Clear communication throughout, including when the news is not good.'],
  ['Innovation', 'Modern ideas, used where they solve a practical problem.'],
  ['Responsibility', 'Care with your data, your budget and your deadlines.'],
  ['Improvement', 'Products, processes and habits that get better over time.'],
]

export default function About() {
  const details = [['Legal name', company.legalName], ['CIN', company.cin], ['PAN', company.pan], ['TAN', company.tan], ['Registered office', company.address], ['Business hours', company.hours]]
  return <>
    <SEO path="/about" />
    <PageIntro path="/about" title="A technology company that starts with the business" text="Youpeak Tech builds websites, software and mobile apps from Bangalore. We work with businesses that want digital products people can understand, use and maintain." />
    <section className="band overflow-hidden">
      <div className="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div><h2 className="h-section">How we think</h2><div className="mt-6 space-y-4 text-[1.0625rem] leading-8 sm:text-lg text-[#33435C]"><p>Our approach is short enough to remember: understand the requirement, plan carefully, build properly, and leave behind something that is easy to use and maintain.</p><p><strong className="font-semibold text-midnight">Our mission</strong> is to provide practical and reliable digital solutions that help businesses use technology effectively.</p><p><strong className="font-semibold text-midnight">Our vision</strong> is to help businesses grow through simple, modern and meaningful technology.</p></div></div>
        <Stage3D scene="peak" poster="/3d/peak" width={1000} height={1000} className="mx-auto aspect-square w-full max-w-[19rem] sm:max-w-[28rem] lg:max-w-[32rem]" />
      </div>
    </section>
    <section className="band"><div className="shell grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><h2 className="h-section">What we hold ourselves to</h2><dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2">{values.map(([t, d]) => <div key={t} className="border-t pt-4"><dt className="h-sub">{t}</dt><dd className="mt-2 leading-7 text-muted">{d}</dd></div>)}</dl></div></section>
    <section id="why-us" className="band"><div className="shell"><h2 className="h-section max-w-2xl">What it is like to work with us</h2><dl className="mt-9 grid gap-x-14 gap-y-8 sm:mt-12 sm:gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{advantages.map((a) => <div key={a.title} className="border-t-2 border-midnight pt-5"><dt className="h-sub">{a.title}</dt><dd className="mt-2 leading-7 text-muted">{a.text}</dd></div>)}</dl></div></section>
    <section className="band">
      <div className="shell grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-20">
        <div><h2 className="h-section">Leadership</h2><p className="h-sub mt-7">{company.ceo.name}</p><p className="mt-1 text-muted">{company.ceo.role}</p><a href={company.ceo.url} target="_blank" rel="noopener noreferrer" className="link-arrow mt-3 min-h-10">Personal website <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span></a></div>
        <div><h2 className="h-section">Company details</h2><dl className="mt-7 divide-y border-y">{details.map(([t, d]) => <div key={t} className="grid gap-1 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6"><dt className="text-muted">{t}</dt><dd className="font-medium leading-7">{d}</dd></div>)}</dl></div>
      </div>
    </section>
    <Closing />
  </>
=======
import { BadgeCheck, Eye, Gem, Lightbulb, Scale, RefreshCw, Layers3, Building2, MapPin, Mail, Phone } from 'lucide-react'
import SEO from '../components/SEO'
import { PageHero, SectionTitle, IconCard, CTA, CheckList } from '../components/UI'
import { services, companyDetails } from '../data/siteData'

export default function About() {
  const tones = ['blue','violet','green','coral','amber','cyan']
  const values = [
    {title:'Quality',icon:BadgeCheck,text:'Focus on building dependable and well-designed solutions.'},{title:'Simplicity',icon:Layers3,text:'Keep technology easy to understand and easy to use.'},{title:'Transparency',icon:Eye,text:'Maintain clear communication throughout the project.'},{title:'Innovation',icon:Lightbulb,text:'Use modern ideas to solve practical business problems.'},{title:'Responsibility',icon:Scale,text:'Treat every project carefully and professionally.'},{title:'Improvement',icon:RefreshCw,text:'Continuously improve products, processes and solutions.'}
  ]
  return <><SEO path="/about"/><PageHero eyebrow="About Youpeak Tech" title="Building Technology for Better Business" text="Youpeak Tech is a technology solutions company focused on creating reliable, modern and user-friendly digital products for businesses."/>
    <section className="section-space"><div className="container-site grid gap-12 lg:grid-cols-2 lg:gap-20"><div><SectionTitle eyebrow="Who we are" title="Practical Technology, Thoughtfully Built"/><div data-aos="fade-up" data-aos-delay="100"><p className="body-copy mt-5">We combine thoughtful design and practical development to create solutions that help businesses improve their digital presence and operations.</p><p className="mt-4 leading-7 text-muted">Our approach is simple — understand the requirement, plan carefully, build properly and create a solution that is easy to use and maintain.</p></div></div><div data-aos="fade-left" className="rounded-[2rem] border border-violet-100 bg-gradient-to-br from-brand-50 via-white to-violet-50 p-7 shadow-soft sm:p-9"><h2 className="gradient-text text-xl font-extrabold">What We Do</h2><p className="mt-3 text-sm leading-6 text-muted">Youpeak Tech works with businesses looking to build websites, mobile applications, software and other digital solutions.</p><CheckList items={services.map(s=>s.title)}/></div></div></section>
    <section className="section-wash section-space"><div className="container-site grid gap-6 md:grid-cols-2"><article data-aos="fade-right" className="card relative overflow-hidden p-8 sm:p-10"><span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 to-violet-500"/><span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-lg"><Gem/></span><p className="eyebrow mt-7">Our Mission</p><h2 className="gradient-text text-2xl font-extrabold">Make technology genuinely useful</h2><p className="mt-4 leading-7 text-muted">To provide practical and reliable digital solutions that help businesses use technology effectively.</p></article><article data-aos="fade-left" data-aos-delay="100" className="card relative overflow-hidden p-8 sm:p-10"><span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent-500 to-cyan-500"/><span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent-600 to-cyan-500 text-white shadow-lg"><Eye/></span><p className="eyebrow mt-7">Our Vision</p><h2 className="gradient-text text-2xl font-extrabold">Support meaningful growth</h2><p className="mt-4 leading-7 text-muted">To help businesses grow through simple, modern and meaningful technology solutions.</p></article></div></section>
    <section className="section-space"><div className="container-site"><SectionTitle eyebrow="Our Values" title="Principles Behind Our Work" align="center"/><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{values.map((v,i)=><IconCard key={v.title} {...v} tone={tones[i]} delay={(i%3)*80}/>)}</div></div></section>
    
    {/* Registered Corporate Entity Information */}
    <section className="section-wash section-space">
      <div className="container-site">
        <div data-aos="fade-up" className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card sm:p-12">
          <SectionTitle eyebrow="Corporate Entity" title="Official Company Details" text="Youpeak Tech operates as an incorporated enterprise with registered details and tax identifications:" />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Legal Entity Name</p>
              <p className="mt-2 text-base font-extrabold text-ink">{companyDetails.legalName}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Corporate Identification (CIN)</p>
              <p className="mt-2 font-mono text-base font-extrabold text-brand-700">{companyDetails.cin}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Tax Identifiers</p>
              <p className="mt-2 font-mono text-sm font-extrabold text-ink">
                PAN: <span className="text-brand-600">{companyDetails.pan}</span>
                <span className="mx-2 text-slate-300">|</span>
                TAN: <span className="text-brand-600">{companyDetails.tan}</span>
              </p>
            </div>
            <div className="sm:col-span-2 lg:col-span-2 rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Registered Office Address</p>
              <p className="mt-2 text-sm leading-6 font-bold text-slate-700">{companyDetails.address}</p>
            </div>
            <div className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Official Communications</p>
              <p className="mt-2 text-sm font-bold text-slate-700">
                Phone: <a href={companyDetails.phoneTel} className="text-brand-600 hover:underline">{companyDetails.phoneDisplay}</a>
              </p>
              <p className="mt-1 text-sm font-bold text-slate-700">
                Email: <a href={companyDetails.emailMailto} className="text-brand-600 hover:underline">{companyDetails.email}</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <CTA/></>
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
}
