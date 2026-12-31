import { Link } from 'react-router-dom'
import { company, socialLinks, whatsappLink } from '../data/company'
import { servicePath, services } from '../data/services'
import { socialIcons } from './BrandIcons'
import Logo from './Logo'

const pages = [['About', '/about'], ['Services', '/services'], ['Projects', '/projects'], ['Industries', '/industries'], ['Insights', '/insights'], ['Contact', '/contact']]
const link = 'inline-flex min-h-10 items-center text-muted transition hover:text-electric lg:min-h-8'

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="shell grid grid-cols-[.8fr_1.2fr] gap-x-6 gap-y-10 py-12 sm:py-16 lg:grid-cols-[1.5fr_.7fr_1.1fr_1.4fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <Logo />
          <p className="mt-5 max-w-sm leading-7 text-muted">Youpeak Tech builds websites, custom software, mobile apps and automation for businesses, from Bangalore.</p>
          <ul className="mt-6 flex gap-2">
            {socialLinks.map(({ name, url }) => { const Icon = socialIcons[name]; return <li key={name}><a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Youpeak Tech on ${name} (opens in a new tab)`} className="grid h-11 w-11 place-items-center rounded-xl border text-[#33435C] transition hover:border-electric hover:text-electric"><Icon className="h-5 w-5" /></a></li> })}
          </ul>
        </div>
        <Column title="Company">{pages.map(([label, to]) => <li key={to}><Link to={to} className={link}>{label}</Link></li>)}</Column>
        <Column title="Services">{services.map((s) => <li key={s.slug}><Link to={servicePath(s.slug)} className={link}>{s.title}</Link></li>)}</Column>
        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-semibold">Contact</h2>
          <address className="mt-4 space-y-3 not-italic leading-7 text-muted">
            <p><a href={company.phoneTel} className={link}>{company.phoneDisplay}</a><br /><a href={company.emailMailto} className={link}>{company.email}</a><br /><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a></p>
            <p className="max-w-xs">{company.address}</p>
            <p>{company.hours}</p>
          </address>
        </div>
      </div>
      <div className="border-t">
        <div className="shell flex flex-col gap-3 py-6 text-sm md:pr-24 text-muted lg:flex-row lg:items-center lg:justify-between">
          <p>© <span suppressHydrationWarning>{new Date().getFullYear()}</span> {company.legalName}. All rights reserved. CIN {company.cin}</p>
          <p className="flex flex-wrap gap-x-6 whitespace-nowrap"><Link to="/privacy" className={link}>Privacy Policy</Link><Link to="/terms" className={link}>Terms &amp; Conditions</Link></p>
        </div>
      </div>
    </footer>
  )
}

function Column({ title, children }) {
  return <nav aria-label={title}><h2 className="font-semibold">{title}</h2><ul className="mt-3 lg:space-y-1">{children}</ul></nav>
}
