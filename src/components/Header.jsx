<<<<<<< HEAD
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import * as m from 'framer-motion/m'
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react'
import { company } from '../data/company'
import { serviceGroups, servicePath, services } from '../data/services'
import Logo from './Logo'

const links = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Projects', '/projects'], ['Industries', '/industries'], ['Insights', '/insights'], ['Contact', '/contact']]

export default function Header() {
  const { pathname } = useLocation()
  // Menus belong to the page they were opened on, so following a link closes them.
  return <Bar key={pathname} />
}

function Bar() {
  const [scrolled, setScrolled] = useState(false)
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const megaRef = useRef(null)
  const megaButton = useRef(null)
  const menuButton = useRef(null)
  const closeTimer = useRef(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(closeTimer.current) }
  }, [])

  useEffect(() => {
    if (!mega && !mobile) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      ;(mega ? megaButton : menuButton).current?.focus()
      setMega(false); setMobile(false)
    }
    const onDown = (e) => { if (mega && !megaRef.current?.contains(e.target)) setMega(false) }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    if (mobile) document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
      document.body.style.overflow = ''
    }
  }, [mega, mobile])

  const linkClass = ({ isActive }) => `rounded-lg px-3 py-2 text-[0.95rem] font-medium transition text-[#33435C] hover:text-electric ${isActive ? '!text-electric underline decoration-2 underline-offset-8' : ''}`
  const hover = (open) => (e) => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setMega(open), open ? 80 : 180)
  }

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 ${mega || mobile ? 'bg-white' : scrolled ? 'bg-white lg:bg-white/95 lg:backdrop-blur-md' : 'border-transparent bg-white'}`}>
      <div className="shell flex h-16 items-center sm:h-[4.5rem] justify-between gap-6">
        <Logo />
        <nav aria-label="Main" className="hidden items-center xl:flex">
          {links.map(([label, to]) => label !== 'Services' ? <NavLink key={to} to={to} end={to === '/'} className={linkClass}>{label}</NavLink> : (
            <div key={to} ref={megaRef} onPointerEnter={hover(true)} onPointerLeave={hover(false)} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMega(false) }}>
              <span className="flex items-center">
                <NavLink to={to} className={(s) => `${linkClass(s)} !pr-1`}>{label}</NavLink>
                <button ref={megaButton} type="button" aria-expanded={mega} aria-controls="services-menu" aria-label="Show all services" onClick={() => { clearTimeout(closeTimer.current); setMega((v) => !v) }} className="grid h-9 w-7 place-items-center rounded-lg text-[#33435C]">
                  <ChevronDown size={16} aria-hidden="true" className={`transition duration-300 ${mega ? 'rotate-180' : ''}`} />
                </button>
              </span>
              <AnimatePresence>{mega && <MegaMenu />}</AnimatePresence>
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={company.phoneTel} className="hidden items-center gap-2 text-[0.95rem] font-medium text-[#33435C] hover:text-electric 2xl:inline-flex"><Phone size={16} aria-hidden="true" />{company.phoneDisplay}</a>
          <Link to="/contact" data-track="nav_enquiry" className="btn-primary !min-h-11 !px-5 !py-2 max-sm:hidden">Start a project</Link>
          <button ref={menuButton} type="button" className="grid h-11 w-11 place-items-center rounded-xl border text-midnight xl:hidden" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? 'Close menu' : 'Open menu'} onClick={() => setMobile((v) => !v)}>
            {mobile ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <AnimatePresence>{mobile && <MobileMenu />}</AnimatePresence>
    </header>
  )
}

function MegaMenu() {
  return (
    <m.div id="services-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-x-0 top-full border-b bg-white shadow-lift">
      <div className="shell grid grid-cols-3 gap-10 py-9">
        {serviceGroups.map((g) => (
          <div key={g.id}>
            <p className="font-display text-lg font-semibold">{g.title}</p>
            <ul className="mt-3 space-y-1">
              {services.filter((s) => s.group === g.id).map((s) => (
                <li key={s.slug}><NavLink to={servicePath(s.slug)} className={({ isActive }) => `-mx-3 flex items-center gap-4 rounded-xl p-3 transition hover:bg-tint ${isActive ? 'bg-tint' : ''}`}>
                  <img src={`/3d/${s.slug}-480.webp`} alt="" width="480" height="480" className="h-14 w-14 shrink-0" />
                  <span><span className="block font-semibold">{s.title}</span><span className="mt-0.5 block text-sm leading-5 text-muted">{s.text}</span></span>
                </NavLink></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </m.div>
  )
}

function MobileMenu() {
  return (
    <m.div id="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.22 }} className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] sm:h-[calc(100dvh-4.5rem)] overflow-y-auto border-t bg-white xl:hidden">
      <nav aria-label="Mobile" className="shell pb-28 pt-4">
        <ul className="divide-y">
          {links.map(([label, to]) => <li key={to}>
            {label === 'Services' ? (
              <details className="group">
                <summary className="flex min-h-14 cursor-pointer items-center justify-between font-display text-xl font-semibold">Services <ChevronDown size={20} aria-hidden="true" className="transition group-open:rotate-180" /></summary>
                <ul className="pb-4">
                  <li><Link to="/services" className="flex min-h-11 items-center font-semibold text-electric">All services</Link></li>
                  {services.map((s) => <li key={s.slug}><NavLink to={servicePath(s.slug)} className={({ isActive }) => `flex min-h-11 items-center ${isActive ? 'font-semibold text-electric' : 'text-[#33435C]'}`}>{s.title}</NavLink></li>)}
                </ul>
              </details>
            ) : <NavLink to={to} end={to === '/'} className={({ isActive }) => `flex min-h-14 items-center font-display text-xl font-semibold ${isActive ? 'text-electric' : ''}`}>{label}</NavLink>}
          </li>)}
        </ul>
        <Link to="/contact" data-track="nav_enquiry" className="btn-primary mt-7 w-full">Start a project <ArrowRight size={18} aria-hidden="true" /></Link>
        <a href={company.phoneTel} className="btn-outline mt-3 w-full"><Phone size={17} aria-hidden="true" />{company.phoneDisplay}</a>
      </nav>
    </m.div>
  )
=======
import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react'
import Logo from './Logo'
import { companyDetails } from '../data/siteData'

const links = [['Home','/'],['About Us','/about'],['Services','/services'],['Projects','/projects'],['Why Us','/why-us'],['Contact','/contact']]

export default function Header() {
  const [open, setOpen] = useState(false)
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [open])
  return <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 shadow-[0_8px_30px_-24px_rgba(40,60,110,.55)] backdrop-blur-xl">
    <div className="hidden border-b border-slate-800 bg-[#071624] px-4 py-1.5 text-xs text-slate-300 sm:block">
      <div className="container-site flex flex-wrap items-center justify-between gap-2">
        <span className="font-semibold text-cyan-300 tracking-wider text-[11px] sm:text-xs">
          {companyDetails.legalName}
        </span>
        <div className="flex items-center gap-5 text-xs">
          <a href={companyDetails.phoneTel} className="inline-flex items-center gap-1.5 font-medium transition hover:text-white">
            <Phone size={12} className="text-cyan-400" />
            <span>{companyDetails.phoneDisplay}</span>
          </a>
          <a href={companyDetails.emailMailto} className="inline-flex items-center gap-1.5 font-medium transition hover:text-white">
            <Mail size={12} className="text-cyan-400" />
            <span>{companyDetails.email}</span>
          </a>
        </div>
      </div>
    </div>
    <div className="container-site flex h-[72px] items-center justify-between">
      <Logo />
      <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
        {links.map(([label,path]) => <NavLink key={path} to={path} className={({isActive}) => `relative py-2 text-sm font-bold transition hover:text-violet-600 ${isActive ? 'text-brand-700' : 'text-slate-600'}`}>{({isActive}) => <>{label}{isActive && <span className="absolute inset-x-1 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-brand-500 via-violet-500 to-cyan-500" />}</>}</NavLink>)}
      </nav>
      <div className="hidden lg:flex items-center gap-4">
        <a href={companyDetails.phoneTel} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-brand-500 hover:text-brand-700 transition">
          <Phone size={14} className="text-brand-600" />
          <span>{companyDetails.phoneDisplay}</span>
        </a>
        <Link className="btn-primary !min-h-10 !px-5 !py-2.5" to="/contact">Get in Touch <ArrowUpRight size={16}/></Link>
      </div>
      <button className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-ink lg:hidden" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X/> : <Menu/>}</button>
    </div>
    <div id="mobile-menu" className={`absolute inset-x-0 top-[72px] border-b border-slate-200 bg-white shadow-xl transition-all duration-300 lg:hidden ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'}`}>
      <nav className="container-site flex max-h-[calc(100vh-72px)] flex-col gap-1 overflow-y-auto py-5" aria-label="Mobile navigation">
        <div className="mb-2 rounded-xl bg-slate-900 p-3.5 text-xs text-slate-300">
          <p className="font-bold text-cyan-300 text-[11px] uppercase tracking-wider">{companyDetails.legalName}</p>
          <div className="mt-2.5 flex flex-col gap-2">
            <a href={companyDetails.phoneTel} className="flex items-center gap-2 text-white font-semibold">
              <Phone size={13} className="text-cyan-400" /> {companyDetails.phoneDisplay}
            </a>
            <a href={companyDetails.emailMailto} className="flex items-center gap-2 text-white font-semibold">
              <Mail size={13} className="text-cyan-400" /> {companyDetails.email}
            </a>
          </div>
        </div>
        {links.map(([label,path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)} className={({isActive}) => `rounded-xl px-4 py-3.5 text-base font-semibold ${isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-50'}`}>{label}</NavLink>)}
        <Link className="btn-primary mt-3" to="/contact" onClick={() => setOpen(false)}>Get in Touch <ArrowUpRight size={17}/></Link>
      </nav>
    </div>
  </header>
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
}
