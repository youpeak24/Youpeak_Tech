import SEO from '../components/SEO'
import PageIntro from '../components/PageIntro'
import ServiceGroups from '../components/ServiceGroups'
import Ascent from '../components/Ascent'
import Closing from '../components/Closing'

export default function Services() {
  return <>
    <SEO path="/services" />
    <PageIntro path="/services" title="Digital services for every stage of your business" text="Youpeak Tech provides nine services, from a first website to connected software. Each page explains what is included, how we work and the questions clients should ask." />
    <section className="band" aria-labelledby="all-services"><div className="shell"><h2 id="all-services" className="sr-only">All services</h2><ServiceGroups /></div></section>
    <section className="band overflow-hidden"><div className="shell"><div className="mb-10 max-w-2xl lg:mb-6"><h2 className="h-section">How every project runs</h2><p className="lede mt-5">The details change with the service. The order does not.</p></div><Ascent /></div></section>
    <section className="band"><div className="shell grid gap-8 lg:grid-cols-2 lg:gap-20"><h2 className="h-section">Not sure which service you need?</h2><div className="space-y-5 leading-8 text-muted"><p>Describe the problem and we will suggest where to start. If a small fix or an existing product would serve you better than a new build, we will tell you.</p><p>Most projects combine two or three services: design with web development, for example, or custom software with cloud setup. You deal with one team throughout.</p></div></div></section>
    <Closing />
  </>
}
