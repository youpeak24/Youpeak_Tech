import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y, EffectCoverflow, Keyboard } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import { projectsData } from '../../data/projectsData'
import { caseStudies } from '../../data/caseStudies'
import Picture from '../Picture'

const featured = projectsData.filter((p) => caseStudies[p.slug])

export default function ProjectCarousel() {
  const swiper = useRef(null)
  const arrow = 'grid h-12 w-12 place-items-center rounded-xl border bg-white transition hover:border-electric hover:text-electric'
  return (
    <div className="mt-9 sm:mt-12">
      <Swiper onSwiper={(s) => { swiper.current = s }} modules={[EffectCoverflow, Keyboard, A11y]} effect="coverflow" coverflowEffect={{ rotate: 24, stretch: 0, depth: 220, modifier: 1, slideShadows: false }}
        centeredSlides slidesPerView="auto" initialSlide={2} rewind grabCursor keyboard={{ enabled: true, onlyInViewport: true }} speed={650} a11y={{ containerMessage: 'Featured projects', slideLabelMessage: 'Project {{index}} of {{slidesLength}}' }} className="!overflow-visible">
        {featured.map((p) => (
          <SwiperSlide key={p.slug} className="!w-[min(86vw,46rem)] px-2 sm:px-4">
            {({ isActive }) => (
              <article>
                <div className="overflow-hidden rounded-panel border bg-tint shadow-frame"><Picture project={p} sizes="(min-width: 860px) 46rem, 86vw" className="aspect-video w-full object-cover object-top" /></div>
                <div className={`mt-6 grid gap-4 transition-opacity duration-500 sm:grid-cols-[1fr_auto] sm:gap-10 ${isActive ? '' : 'sm:opacity-0'}`} inert={!isActive}>
                  <div>
                    <p className="text-sm text-muted">{p.industry}</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em]">{p.title}</h3>
                    <p className="mt-2 leading-7 text-muted">{p.desc}</p>
                    <p className="mt-2 text-sm text-muted"><span className="font-semibold text-midnight">Built with</span> {p.tech.join(', ')}</p>
                  </div>
                  <div className="flex gap-6 sm:flex-col sm:gap-1">
                    <Link to={`/projects/${p.slug}`} className="link-arrow min-h-11">Case study<span className="sr-only">: {p.title}</span> <ArrowRight size={17} aria-hidden="true" /></Link>
                    <a href={p.link} target="_blank" rel="noopener noreferrer" className="link-arrow min-h-11">Visit site<span className="sr-only">: {p.title} (opens in a new tab)</span> <ArrowUpRight size={17} aria-hidden="true" /></a>
                  </div>
                </div>
              </article>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="shell mt-6 flex justify-center sm:mt-8 gap-3">
        <button type="button" className={arrow} aria-label="Previous project" onClick={() => swiper.current?.slidePrev()}><ArrowLeft size={20} aria-hidden="true" /></button>
        <button type="button" className={arrow} aria-label="Next project" onClick={() => swiper.current?.slideNext()}><ArrowRight size={20} aria-hidden="true" /></button>
      </div>
    </div>
  )
}
