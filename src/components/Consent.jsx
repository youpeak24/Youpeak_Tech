import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { needsConsentChoice, setConsent } from '../lib/analytics'

/** Only appears when analytics is configured and the visitor has not chosen yet. It never blocks the page. */
export default function Consent() {
  const [ask, setAsk] = useState(false)
  useEffect(() => {
    const id = requestAnimationFrame(() => setAsk(needsConsentChoice()))
    return () => cancelAnimationFrame(id)
  }, [])
  if (!ask) return null
  const choose = (granted) => { setConsent(granted); setAsk(false) }
  return (
    <section aria-label="Analytics choice" className="fixed bottom-4 left-4 z-[60] max-w-sm rounded-panel border bg-white p-5 shadow-lift max-sm:right-24">
      <p className="text-sm leading-6 text-[#33435C]">May we use analytics cookies to see which pages are useful? The site works the same either way. <Link to="/privacy#analytics" className="font-semibold text-electric underline underline-offset-4">Privacy Policy</Link></p>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => choose(true)} className="btn-outline !min-h-11 flex-1 !px-4 !py-2">Allow</button>
        <button type="button" onClick={() => choose(false)} className="btn-outline !min-h-11 flex-1 !px-4 !py-2">Decline</button>
      </div>
    </section>
  )
}
