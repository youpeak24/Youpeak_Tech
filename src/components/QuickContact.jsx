import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { whatsappLink } from '../data/company'
import { getService } from '../data/services'
import { WhatsAppIcon } from './BrandIcons'

/** One WhatsApp button above the chat launcher. The opening message names the service being viewed. */
export default function QuickContact() {
  const { pathname } = useLocation()
  useScrollDirection()
  const topic = getService(pathname.match(/^\/services\/([^/]+)/)?.[1])?.title
  return (
    <aside aria-label="Quick contact" className="float-btn fixed bottom-[calc(5rem+env(safe-area-inset-bottom,0px))] right-5 z-40 md:bottom-[5.75rem] md:right-[1.35rem] print:hidden">
    <a href={whatsappLink(topic)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="grid h-11 w-11 place-items-center rounded-full bg-[#128C4B] text-white shadow-card sm:shadow-lift transition duration-300 ease-out hover:scale-105 md:h-12 md:w-12">
      <WhatsAppIcon className="h-6 w-6" />
    </a>
    </aside>
  )
}

/** Marks <html data-scroll="down"> while reading down, so index.css can move the floating buttons out of the way on phones. */
function useScrollDirection() {
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 12) return
      document.documentElement.dataset.scroll = y > last && y > 160 ? 'down' : 'up'
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
}
