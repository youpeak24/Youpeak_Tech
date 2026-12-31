/**
 * Conversion tracking with consent.
 *
 * Nothing loads and no banner appears unless VITE_GA_MEASUREMENT_ID is set. When it is, Google Analytics is only
 * downloaded after the visitor accepts. Global Privacy Control and Do Not Track count as a refusal.
 * Events never include what people type into forms.
 */
const ID = import.meta.env.VITE_GA_MEASUREMENT_ID
const KEY = 'yp-analytics-consent'
let started = false

const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }
const optedOut = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1'

export const analyticsConfigured = Boolean(ID)
export const needsConsentChoice = () => analyticsConfigured && !optedOut() && !read()

function start() {
  if (started || !ID) return
  started = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) }
  window.gtag('js', new Date())
  window.gtag('config', ID, { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(ID)}`
  document.head.appendChild(s)
}

export function setConsent(granted) {
  try { localStorage.setItem(KEY, granted ? 'granted' : 'denied') } catch { /* storage blocked: applies to this page view only */ }
  if (granted) { start(); trackPage(window.location.pathname) }
  else if (started) window[`ga-disable-${ID}`] = true
}

/** Records an event if analytics is running, and otherwise does nothing. */
export function track(name, params = {}) {
  if (started) window.gtag('event', name, params)
}
export function trackPage(path) {
  if (!analyticsConfigured || optedOut() || read() !== 'granted') return
  start()
  track('page_view', { page_path: path, page_location: window.location.origin + path })
}

/** Records phone, email and WhatsApp clicks anywhere on the site, plus elements marked with data-track. */
export function watchContactClicks() {
  const onClick = (e) => {
    const el = e.target.closest?.('a[href], [data-track]')
    if (!el) return
    const href = el.getAttribute('href') ?? ''
    const page_path = window.location.pathname
    if (href.startsWith('tel:')) track('contact_call', { page_path })
    else if (href.startsWith('mailto:')) track('contact_email', { page_path })
    else if (href.includes('wa.me/')) track('contact_whatsapp', { page_path })
    else if (el.dataset.track) track('cta_click', { page_path, cta: el.dataset.track })
  }
  document.addEventListener('click', onClick)
  return () => document.removeEventListener('click', onClick)
}
