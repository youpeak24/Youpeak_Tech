<<<<<<< HEAD
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { LazyMotion, MotionConfig } from 'framer-motion'
import * as m from 'framer-motion/m'
import Header from './components/Header'
import Footer from './components/Footer'
import QuickContact from './components/QuickContact'
import Consent from './components/Consent'
import { chatConfig } from './components/chatbot/chatConfig'
import { trackPage, watchContactClicks } from './lib/analytics'
import { routes, preloadRoute } from './routes'

const Chatbot = lazy(() => import('./components/chatbot/Chatbot'))
const motionFeatures = () => import('./lib/motionFeatures').then((mod) => mod.default)

/** Starts downloading a page when someone points at, touches or focuses a link to it. */
function usePrefetch() {
  useEffect(() => {
    const seen = new Set()
    const onIntent = (e) => {
      const href = e.target.closest?.('a[href^="/"]')?.getAttribute('href')?.split(/[?#]/)[0]
      if (!href || seen.has(href)) return
      seen.add(href)
      preloadRoute(href).catch(() => seen.delete(href))
    }
    const events = ['pointerover', 'touchstart', 'focusin']
    events.forEach((name) => document.addEventListener(name, onIntent, { passive: true }))
    return () => events.forEach((name) => document.removeEventListener(name, onIntent))
  }, [])
}

/** True once the browser has finished the important work. Keeps the chat widget out of the prerendered HTML and first load. */
function useIdle() {
  const [idle, setIdle] = useState(false)
  useEffect(() => {
    const run = () => setIdle(true)
    const id = window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 4000 }) : window.setTimeout(run, 1500)
    return () => (window.cancelIdleCallback ?? window.clearTimeout)(id)
  }, [])
  return idle
}

/** Goes to the top on a new page, or to the target when the address has a #fragment, and moves focus for screen readers. */
function useRouteChange(mainRef) {
  const { pathname, hash } = useLocation()
  const first = useRef(true)
  useEffect(() => {
    trackPage(pathname)
    if (first.current) { first.current = false; return }
    if (hash) {
      const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname, hash, mainRef])
}
=======
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import AOSController from './components/AOSController'
import FloatingSocialButtons from './components/FloatingSocialButtons'
import Chatbot from './components/chatbot/Chatbot'
import { chatConfig } from './components/chatbot/chatConfig'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import WhyUs from './pages/WhyUs'
import Contact from './pages/Contact'
import Projects from './pages/Projects'
import { PrivacyPolicy, Terms } from './pages/Legal'
import NotFound from './pages/NotFound'
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f

export default function App() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
<<<<<<< HEAD
  const mainRef = useRef(null)
  const [landed] = useState(pathname)
  const idle = useIdle()
  usePrefetch()
  useRouteChange(mainRef)
  useEffect(() => watchContactClicks(), [])

  return (
    <LazyMotion features={motionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a href="#main" className="sr-only z-[100] rounded-xl bg-electric px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <Header />
        <main id="main" ref={mainRef} tabIndex={-1} className="outline-none">
          <PageTransition key={pathname} animate={pathname !== landed}>
            <Suspense fallback={<div className="min-h-screen"><div className="route-bar" role="progressbar" aria-label="Loading page" /></div>}>
              <Routes>{routes.map(({ path, element }) => <Route key={path} path={path} element={element} />)}</Routes>
            </Suspense>
          </PageTransition>
        </main>
        <Footer />
        <QuickContact />
        <Consent />
        {idle && <Suspense fallback={null}><Chatbot config={chatConfig} page={pathname} onNavigate={navigate} /></Suspense>}
      </MotionConfig>
    </LazyMotion>
  )
}

/** The landing page is never animated, so its content is visible before any script runs. */
function PageTransition({ animate, children }) {
  return <m.div initial={animate ? { opacity: 0, y: 14 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>{children}</m.div>
}
=======
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop/>
      <AOSController/>
      <Header/>
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/services" element={<Services/>}/>
          <Route path="/projects" element={<Projects/>}/>
          <Route path="/previous-projects" element={<Navigate to="/projects" replace/>}/>
          <Route path="/why-us" element={<WhyUs/>}/>
          <Route path="/contact" element={<Contact/>}/>
          <Route path="/privacy" element={<PrivacyPolicy/>}/>
          <Route path="/terms" element={<Terms/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
      </main>
      <Footer/>
      <FloatingSocialButtons/>
      <Chatbot config={chatConfig} page={pathname} onNavigate={navigate}/>
    </div>
  )
}
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
