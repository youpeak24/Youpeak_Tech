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
}
