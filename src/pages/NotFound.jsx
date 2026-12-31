import { Link } from 'react-router-dom'
<<<<<<< HEAD
import SEO from '../components/SEO'

export default function NotFound() {
  return <>
    <SEO path="/404" />
    <section className="contours"><div className="shell flex min-h-[80vh] flex-col justify-center py-32"><p className="font-display text-lg font-semibold text-electric">Error 404</p><h1 className="h-page mt-3 max-w-2xl">This page is off the map</h1><p className="lede mt-5 max-w-xl">The address may have changed or never existed. These pages will get you back on track.</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link to="/" className="btn-primary">Go to the home page</Link><Link to="/services" className="btn-outline">See our services</Link><Link to="/contact" className="btn-outline">Contact us</Link></div></div></section>
  </>
}
=======
import { ArrowLeft, MessageSquare } from 'lucide-react'
import SEO from '../components/SEO'

export default function NotFound(){ return <><SEO path="/404"/><section className="section-wash grid min-h-[65vh] place-items-center overflow-hidden px-5 py-20 text-center"><div data-aos="zoom-in"><p className="gradient-text-bright text-7xl font-black tracking-[-.06em] sm:text-8xl">404</p><h1 className="gradient-text mt-4 text-4xl font-black tracking-[-.04em] sm:text-5xl">Page Not Found</h1><p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-muted">The page you&apos;re looking for doesn&apos;t exist or may have been moved.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link to="/" className="btn-primary"><ArrowLeft size={17}/> Go Home</Link><Link to="/contact" className="btn-secondary">Contact Us <MessageSquare size={17}/></Link></div></div></section></> }
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
