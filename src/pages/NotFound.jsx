import { Link } from 'react-router-dom'
import SEO from '../components/SEO'

export default function NotFound() {
  return <>
    <SEO path="/404" />
    <section className="contours"><div className="shell flex min-h-[80vh] flex-col justify-center py-32"><p className="font-display text-lg font-semibold text-electric">Error 404</p><h1 className="h-page mt-3 max-w-2xl">This page is off the map</h1><p className="lede mt-5 max-w-xl">The address may have changed or never existed. These pages will get you back on track.</p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link to="/" className="btn-primary">Go to the home page</Link><Link to="/services" className="btn-outline">See our services</Link><Link to="/contact" className="btn-outline">Contact us</Link></div></div></section>
  </>
}
