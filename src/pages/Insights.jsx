import { useState } from 'react'
import SEO from '../components/SEO'
import PageIntro from '../components/PageIntro'
import ArticleCard from '../components/ArticleCard'
import Closing from '../components/Closing'
import { articles } from '../data/articles'

const categories = ['All', ...new Set(articles.map((a) => a.category))]

export default function Insights() {
  const [category, setCategory] = useState('All')
  const shown = category === 'All' ? articles : articles.filter((a) => a.category === category)
  return <>
    <SEO path="/insights" />
    <PageIntro path="/insights" title="Insights for people planning digital projects" text="Practical guides and honest comparisons. Where we state a fact from elsewhere, we link to the source." />
    <section className="band !pt-10 lg:!pt-14">
      <div className="shell grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-20">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap content-start gap-2 lg:flex-col lg:items-start">
          {categories.map((c) => <button key={c} type="button" aria-pressed={c === category} onClick={() => setCategory(c)} className={`min-h-11 rounded-xl border px-4 text-left font-medium transition ${c === category ? 'border-electric bg-electric text-white' : 'bg-white text-[#33435C] hover:border-electric hover:text-electric lg:border-transparent'}`}>{c}</button>)}
        </div>
        <div><h2 className="sr-only">Articles</h2><p role="status" className="sr-only">{shown.length} articles shown</p><div className="border-b">{shown.map((a) => <ArticleCard key={a.slug} article={a} />)}</div></div>
      </div>
    </section>
    <Closing title="Have a question we should answer?" text="Send it to us. If it is useful to others, it may become the next guide." />
  </>
}
