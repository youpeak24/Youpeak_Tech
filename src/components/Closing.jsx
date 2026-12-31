import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { company, whatsappLink } from '../data/company'

/** Final call to action on inner pages. `service` pre-selects the enquiry form. */
export default function Closing({ title = 'Tell us what you are planning', text = 'A few sentences are enough to start. We will reply with questions, then an estimate.', service, topic }) {
  return (
    <section className="contours">
      <div className="shell flex flex-col gap-8 py-14 sm:py-20 lg:py-24 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl"><h2 className="h-section">{title}</h2><p className="lede mt-5">{text}</p></div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to={service ? `/contact?service=${service}` : '/contact'} data-track="closing_enquiry" className="btn-primary">Start your project <ArrowRight size={18} className="nudge" aria-hidden="true" /></Link>
          <a href={whatsappLink(topic)} target="_blank" rel="noopener noreferrer" className="btn-outline">WhatsApp {company.phoneDisplay}</a>
        </div>
      </div>
    </section>
  )
}
