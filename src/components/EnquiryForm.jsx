import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowRight, CircleAlert, CircleCheck } from 'lucide-react'
import { company } from '../data/company'
import { getService, services } from '../data/services'
import { track } from '../lib/analytics'
import { CONTACT_LIMITS, HONEYPOT_FIELD, cleanContact, validateContact } from '../shared/contact'

const initial = { name: '', email: '', phone: '', company: '', service: '', details: '', [HONEYPOT_FIELD]: '' }
const REQUEST_TIMEOUT_MS = 20000
const FALLBACK_ERROR = 'Your enquiry could not be sent. Please check your connection and try again.'

/** Project enquiry form. Posts to api/contact.js, which applies the same validation rules. */
export default function EnquiryForm() {
  const uid = useId()
  const { search } = useLocation()
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const formRef = useRef(null)
  const doneRef = useRef(null)
  const sending = useRef(false)

  // /contact?service=<slug> pre-selects the service. This runs after hydration because the prerendered page has no query.
  useEffect(() => {
    const title = getService(new URLSearchParams(search).get('service'))?.title
    if (!title) return
    const frame = requestAnimationFrame(() => setForm((f) => (f.service ? f : { ...f, service: title })))
    return () => cancelAnimationFrame(frame)
  }, [search])
  useEffect(() => { if (status === 'success') doneRef.current?.focus() }, [status])

  const update = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    setErrors((c) => (c[name] ? { ...c, [name]: undefined } : c))
  }
  // Shows field messages and moves the cursor to the first field that needs attention.
  const showErrors = (next) => {
    setErrors(next)
    formRef.current?.elements.namedItem(Object.keys(initial).find((name) => next[name]))?.focus()
  }
  const submit = async (e) => {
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
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...data, [HONEYPOT_FIELD]: form[HONEYPOT_FIELD] }), signal: controller.signal })
      // A platform error page is not JSON, so treat an unreadable reply as a failure.
      const result = await response.json().catch(() => null)
      if (response.ok && result?.ok) { track('generate_lead', { service: data.service, page_path: window.location.pathname }); setStatus('success'); setForm(initial); return }
      if (result?.fields) { setStatus('idle'); showErrors(result.fields); return }
      setErrorMessage(result?.error || FALLBACK_ERROR); setStatus('error')
    } catch {
      setErrorMessage(FALLBACK_ERROR); setStatus('error')
    } finally {
      window.clearTimeout(timeout); sending.current = false
    }
  }

  if (status === 'success') return (
    <div ref={doneRef} tabIndex={-1} role="status" className="rounded-panel border bg-white p-8 shadow-card sm:shadow-lift outline-none sm:p-10">
      <CircleCheck size={36} className="text-emerald-600" aria-hidden="true" />
      <h3 className="h-sub mt-5 !text-2xl">Your enquiry has been sent</h3>
      <p className="mt-3 max-w-md leading-7 text-[#52617A]">Thank you. Our team will read it and reply by email or phone during business hours, Monday to Saturday.</p>
      <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-7">Send another enquiry</button>
    </div>
  )

  const field = (name) => ({ id: `${uid}-${name}`, name, value: form[name], onChange: update, maxLength: CONTACT_LIMITS[name], 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `${uid}-${name}-error` : undefined, className: 'field' })
  const row = (name, label, control, optional) => (
    <div>
      <label htmlFor={`${uid}-${name}`} className="mb-2 block font-medium">{label}{optional && <span className="font-normal text-[#52617A]"> (optional)</span>}</label>
      {control}
      {errors[name] && <p id={`${uid}-${name}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-red-700"><CircleAlert size={15} aria-hidden="true" />{errors[name]}</p>}
    </div>
  )
  return (
    <form ref={formRef} onSubmit={submit} noValidate aria-busy={status === 'loading'} aria-label="Project enquiry" className="relative rounded-panel border bg-white p-5 shadow-card sm:shadow-lift sm:p-9">
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden"><label htmlFor={`${uid}-hp`}>Leave this field empty</label><input id={`${uid}-hp`} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" value={form[HONEYPOT_FIELD]} onChange={update} /></div>
      <div className="grid gap-5 sm:grid-cols-2">
        {row('name', 'Name', <input type="text" autoComplete="name" required {...field('name')} />)}
        {row('email', 'Business email', <input type="email" autoComplete="email" required {...field('email')} />)}
        {row('phone', 'Phone', <input type="tel" autoComplete="tel" required {...field('phone')} />)}
        {row('company', 'Company', <input type="text" autoComplete="organization" {...field('company')} />, true)}
        <div className="sm:col-span-2">{row('service', 'What do you need?', <select required {...field('service')} maxLength={undefined}><option value="">Select a service</option>{services.map((s) => <option key={s.slug}>{s.title}</option>)}<option>Other</option></select>)}</div>
        <div className="sm:col-span-2">{row('details', 'About the project', <textarea rows={5} required placeholder="What should it do, who will use it, and is there a date in mind?" {...field('details')} className="field resize-y py-3 leading-7" />)}</div>
      </div>
      <button type="submit" disabled={status === 'loading'} className="btn-primary mt-7 w-full disabled:cursor-wait disabled:opacity-70 sm:w-auto">{status === 'loading' ? 'Sending…' : <>Send enquiry <ArrowRight size={18} className="nudge" aria-hidden="true" /></>}</button>
      <p className="mt-5 text-sm leading-6 text-[#52617A]">We use these details only to respond to your enquiry. Read the <Link to="/privacy" className="font-semibold text-electric underline underline-offset-4">Privacy Policy</Link>.</p>
      {status === 'error' && <div role="alert" className="mt-5 flex gap-3 rounded-xl bg-red-50 p-4 text-red-800"><CircleAlert className="mt-0.5 shrink-0" size={20} aria-hidden="true" /><p>{errorMessage} You can also <a href={company.emailMailto} className="font-semibold underline">email us</a> or use <a href={company.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">WhatsApp</a>.</p></div>}
    </form>
  )
}
