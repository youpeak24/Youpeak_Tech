<<<<<<< HEAD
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
=======
import { useRef, useState } from 'react'
import { Mail, MapPin, Phone, Clock3, MessageCircle, Send, CheckCircle2, AlertCircle, Building } from 'lucide-react'
import SEO from '../components/SEO'
import { PageHero, SectionTitle } from '../components/UI'
import { services, companyDetails } from '../data/siteData'
import { CONTACT_LIMITS, HONEYPOT_FIELD, cleanContact, validateContact } from '../shared/contact'

const initial = { name:'', email:'', phone:'', company:'', service:'', details:'', [HONEYPOT_FIELD]:'' }
const REQUEST_TIMEOUT_MS = 20000
const FALLBACK_ERROR = 'Your enquiry could not be sent. Please check your connection and try again.'

export default function Contact() {
  const [form,setForm] = useState(initial)
  const [errors,setErrors] = useState({})
  const [status,setStatus] = useState('idle')
  const [errorMessage,setErrorMessage] = useState('')
  const formRef = useRef(null)
  const sending = useRef(false)
  const update = e => {
    const { name, value } = e.target
    setForm(current => ({...current,[name]:value}))
    setErrors(current => current[name] ? {...current,[name]:undefined} : current)
  }
  // Shows field messages and moves the cursor to the first field that needs attention.
  const showErrors = next => {
    setErrors(next)
    const first = Object.keys(initial).find(name => next[name])
    formRef.current?.elements.namedItem(first)?.focus()
  }
  const submit = async e => {
    e.preventDefault()
    if (sending.current) return
    setStatus('idle'); setErrorMessage('')
    const data = cleanContact(form)
    const next = validateContact(data)
    if (Object.keys(next).length) return showErrors(next)
    setErrors({}); setStatus('loading'); sending.current = true
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, [HONEYPOT_FIELD]: form[HONEYPOT_FIELD] }),
        signal: controller.signal,
      })
      // A platform error page is not JSON, so treat an unreadable reply as a failure.
      const result = await response.json().catch(() => null)
      if (response.ok && result?.ok) { setStatus('success'); setForm(initial); return }
      if (result?.fields) { setStatus('idle'); showErrors(result.fields); return }
      setErrorMessage(result?.error || FALLBACK_ERROR); setStatus('error')
    } catch {
      setErrorMessage(FALLBACK_ERROR); setStatus('error')
    } finally {
      window.clearTimeout(timeout); sending.current = false
    }
  }
  const contact = [
    { Icon: Phone, label: 'Phone', value: companyDetails.phoneDisplay, href: companyDetails.phoneTel },
    { Icon: Mail, label: 'Email', value: companyDetails.email, href: companyDetails.emailMailto },
    { Icon: MessageCircle, label: 'WhatsApp', value: companyDetails.whatsappNumber, href: companyDetails.whatsappUrl },
    { Icon: MapPin, label: 'Registered Address', value: companyDetails.address, href: null },
    { Icon: Clock3, label: 'Business Hours', value: companyDetails.hours, href: null }
  ]
  return <><SEO path="/contact"/><PageHero eyebrow="Contact Us" title="Let's Talk About Your Project" text="Have a website, application, software or digital idea? Share your requirements with Youpeak Tech and let's discuss the right solution."/>
    <section className="section-space"><div className="container-site grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
      <div data-aos="fade-right"><SectionTitle eyebrow="Send an enquiry" title="Tell Us What You Need" text="Fill in the form below and share a few details about your project."/>
        <form ref={formRef} onSubmit={submit} noValidate aria-busy={status==='loading'} className="mt-8 grid gap-5 sm:grid-cols-2">
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden"><label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label><input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" value={form[HONEYPOT_FIELD]} onChange={update}/></div>
          <Field label="Full Name" name="name" autoComplete="name" value={form.name} error={errors.name} onChange={update} required/>
          <Field label="Email Address" type="email" name="email" autoComplete="email" value={form.email} error={errors.email} onChange={update} required/>
          <Field label="Phone Number" type="tel" name="phone" autoComplete="tel" value={form.phone} error={errors.phone} onChange={update} required/>
          <Field label="Company Name" name="company" autoComplete="organization" value={form.company} error={errors.company} onChange={update}/>
          <div className="sm:col-span-2"><label className="mb-2 block text-sm font-semibold" htmlFor="service">Service Required <span className="text-red-600">*</span></label><select id="service" name="service" required value={form.service} onChange={update} aria-invalid={!!errors.service} aria-describedby={errors.service?'service-error':undefined} className={`min-h-12 w-full rounded-xl border bg-white px-4 text-sm text-slate-700 ${errors.service?'border-red-400':'border-slate-300'}`}><option value="">Select a service</option>{services.map(s=><option key={s.title}>{s.title}</option>)}<option>Other</option></select>{errors.service&&<ErrorText id="service-error">{errors.service}</ErrorText>}</div>
          <div className="sm:col-span-2"><label className="mb-2 block text-sm font-semibold" htmlFor="details">Project Details <span className="text-red-600">*</span></label><textarea id="details" name="details" rows="6" maxLength={CONTACT_LIMITS.details} required value={form.details} onChange={update} aria-invalid={!!errors.details} aria-describedby={errors.details?'details-error':undefined} placeholder="Tell us about your idea, requirements or goals..." className={`w-full resize-y rounded-xl border px-4 py-3 text-sm placeholder:text-slate-400 ${errors.details?'border-red-400':'border-slate-300'}`}/>{errors.details&&<ErrorText id="details-error">{errors.details}</ErrorText>}</div>
          <div className="sm:col-span-2"><button type="submit" disabled={status==='loading'} className="btn-primary w-full sm:w-auto disabled:cursor-wait disabled:opacity-70">{status==='loading'?'Sending...':<>Send Enquiry <Send size={16}/></>}</button>
          {status==='success'&&<div role="status" className="mt-4 flex max-w-xl gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-800"><CheckCircle2 className="shrink-0" size={20}/><p><strong>Form submitted successfully.</strong> Thank you for contacting us. We will get back to you shortly.</p></div>}
          {status==='error'&&<div role="alert" className="mt-4 flex max-w-xl gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"><AlertCircle className="shrink-0" size={20}/><p>{errorMessage} You can also reach us directly by <a href={companyDetails.emailMailto} className="font-semibold underline">email</a> or <a href={companyDetails.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp</a>.</p></div>}</div>
        </form>
      </div>
      <aside data-aos="fade-left" data-aos-delay="120">
        <div className="color-shadow relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0c263c] via-brand-800 to-violet-600 p-7 text-white sm:p-9">
          <div className="dot-grid absolute inset-0 opacity-10"/>
          <div className="relative">
            <p className="text-xs font-extrabold uppercase tracking-[.2em] text-cyan-300">Contact details</p>
            <h2 className="mt-3 text-2xl font-black">We&apos;re Ready to Listen</h2>
            <p className="mt-3 text-sm leading-6 text-slate-200">
              Reach out directly via phone or email, or drop by our office. Our official corporate entity details are provided below.
            </p>
            <div className="mt-7 space-y-3">
              {contact.map(({Icon,label,value,href},i)=><div key={label} className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition hover:bg-white/10">
                <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white ${i%3===0?'bg-cyan-500':i%3===1?'bg-violet-500':'bg-accent-500'}`}><Icon size={19}/></span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-slate-300">{label}</p>
                  {href ? (
                    <a href={href} className="mt-1 block text-sm font-bold text-white hover:text-cyan-300 transition break-words">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-bold text-white break-words leading-relaxed">{value}</p>
                  )}
                </div>
              </div>)}
            </div>

            {/* Corporate Registration Info Box */}
            <div className="mt-6 rounded-2xl border border-white/15 bg-black/30 p-5 backdrop-blur-md">
              <div className="flex items-center gap-2 text-cyan-300">
                <Building size={16} />
                <p className="text-xs font-bold uppercase tracking-wider">Official Registration Info</p>
              </div>
              <p className="mt-2 text-sm font-extrabold text-white">{companyDetails.legalName}</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-3 text-xs">
                <div className="rounded-lg bg-white/10 p-2.5">
                  <span className="text-slate-400 block font-medium">CIN</span>
                  <span className="font-bold text-white font-mono tracking-wide">{companyDetails.cin}</span>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5">
                  <span className="text-slate-400 block font-medium">PAN</span>
                  <span className="font-bold text-white font-mono tracking-wide">{companyDetails.pan}</span>
                </div>
                <div className="rounded-lg bg-white/10 p-2.5">
                  <span className="text-slate-400 block font-medium">TAN</span>
                  <span className="font-bold text-white font-mono tracking-wide">{companyDetails.tan}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div></section>
  </>
}

function Field({label,name,type='text',autoComplete,value,error,onChange,required}) { return <div><label className="mb-2 block text-sm font-semibold" htmlFor={name}>{label} {required&&<span className="text-red-600">*</span>}</label><input id={name} name={name} type={type} autoComplete={autoComplete} required={required} maxLength={CONTACT_LIMITS[name]} value={value} onChange={onChange} aria-invalid={!!error} aria-describedby={error?`${name}-error`:undefined} className={`min-h-12 w-full rounded-xl border px-4 text-sm ${error?'border-red-400':'border-slate-300'}`}/>{error&&<ErrorText id={`${name}-error`}>{error}</ErrorText>}</div> }
function ErrorText({id,children}) { return <p id={id} className="mt-2 flex items-center gap-1.5 text-xs text-red-600"><AlertCircle size={13}/>{children}</p> }
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
