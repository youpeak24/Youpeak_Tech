import SEO from '../components/SEO'
import PageIntro from '../components/PageIntro'
import EnquiryForm from '../components/EnquiryForm'
import Faq from '../components/Faq'
import { company, whatsappLink } from '../data/company'

const faqs = [
  { q: 'What happens after I send an enquiry?', a: 'Someone from our team reads it and replies by email or phone during business hours. We usually have questions first. Once the requirement is clear, you receive an estimate with scope and timeline.' },
  { q: 'What should I include in my message?', a: 'The problem you want to solve, who will use the product, anything that already exists, and any fixed date. A rough budget range helps us suggest a suitable approach. If you do not have all of this yet, send what you have.' },
  { q: 'Do you publish prices?', a: 'No. The cost of a website, app or system depends on its features, content and integrations, so a fixed price list would mislead you. We estimate each project after discussing it.' },
  { q: 'Can I visit your office?', a: `Yes, during business hours. Please call ${company.phoneDisplay} first so the right person is available.` },
]

export default function Contact() {
  const rows = [
    ['Phone', <a key="p" href={company.phoneTel} className="link-arrow min-h-9">{company.phoneDisplay}</a>],
    ['WhatsApp', <a key="w" href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-9">Start a chat</a>],
    ['Email', <a key="e" href={company.emailMailto} className="link-arrow min-h-9">{company.email}</a>],
    ['Office', <>{company.address}<br /><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Oxford Towers, HAL Old Airport Road, Bangalore 560008')}`} target="_blank" rel="noopener noreferrer" className="link-arrow mt-1 min-h-9">Open in Google Maps</a></>],
    ['Hours', company.hours],
  ]
  return <>
    <SEO path="/contact" />
    <PageIntro path="/contact" title="Tell us about your project" text="Use the form, call or message us on WhatsApp. If you would like a quotation, a few sentences about what you need are enough to begin." />
    <section className="band !pt-10 lg:!pt-20">
      <div className="shell grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-20">
        <div><h2 className="sr-only">Project enquiry form</h2><EnquiryForm /></div>
        <div><h2 className="font-display text-2xl font-semibold tracking-[-0.02em]">Contact details</h2><dl className="mt-6 divide-y border-y">{rows.map(([t, d]) => <div key={t} className="py-4"><dt className="text-sm text-muted">{t}</dt><dd className="mt-1 leading-7">{d}</dd></div>)}</dl><p className="mt-6 text-sm leading-6 text-muted">{company.legalName}<br />CIN {company.cin}</p></div>
      </div>
    </section>
    <section className="band"><div className="shell grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><h2 className="h-section">Before you write</h2><Faq items={faqs} /></div></section>
  </>
}
