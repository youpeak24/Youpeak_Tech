import { Suspense, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import SEO from '../components/SEO'
import Breadcrumbs from '../components/Breadcrumbs'
import ArticleCard from '../components/ArticleCard'
import Closing from '../components/Closing'
import { articles, authorOf, getArticle } from '../data/articles'
import { getService, servicePath } from '../data/services'
import NotFound from './NotFound'

const date = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export default function ArticlePage({ bodies }) {
  const { slug } = useParams()
  const article = getArticle(slug)
  if (!article) return <NotFound />
  const Body = bodies[slug]
  const author = authorOf(article)
  const path = `/insights/${slug}`
  const more = articles.filter((a) => a.slug !== slug).sort((a, b) => (b.category === article.category) - (a.category === article.category)).slice(0, 3)
  return <>
    <SEO path={path} />
    <article>
      <header className="contours border-b"><div className="shell pb-10 pt-24 sm:pb-14 sm:pt-32"><div className="mx-auto max-w-[46rem]">
        <Breadcrumbs path={path} />
        <h1 className="h-page mt-6 sm:mt-8 sm:!text-5xl">{article.title}</h1>
        <p className="lede mt-5">{article.summary}</p>
        <p className="mt-6 text-sm text-muted">By {author.url ? <a href={author.url} rel="author" className="font-semibold underline underline-offset-4">{author.name}</a> : <Link to="/about" className="font-semibold underline underline-offset-4">{author.name}</Link>}, <time dateTime={article.updated}>{date(article.updated)}</time>, {article.minutes} min read</p>
      </div></div></header>
      <div className="shell py-10 sm:py-20"><div className="mx-auto max-w-[46rem]">
        <div className="prose-yp"><Suspense fallback={<p className="min-h-screen">Loading article…</p>}><Body key={slug} /></Suspense></div>
        <Sources key={slug} body={Body} />
        <footer className="mt-14 border-t pt-7 leading-7 text-muted"><p>{author.bio}</p><p className="mt-3">Related: {article.services.map((s, i) => <span key={s}>{i > 0 && ', '}<Link to={servicePath(s)} className="font-semibold text-electric underline-offset-4 hover:underline">{getService(s).title}</Link></span>)}</p></footer>
      </div></div>
    </article>
    <section className="band"><div className="shell"><h2 className="h-section !text-3xl">Keep reading</h2><div className="mt-8 grid gap-x-10 lg:grid-cols-3">{more.map((a) => <ArticleCard key={a.slug} article={a} />)}</div></div></section>
    <Closing service={article.services[0]} />
  </>
}

/** Sources are exported beside each article body, so they download together. */
function Sources({ body }) {
  const [items, setItems] = useState(() => body.loaded?.()?.sources ?? [])
  useEffect(() => {
    let current = true
    body.preload().then((mod) => { if (current) setItems(mod.sources ?? []) })
    return () => { current = false }
  }, [body])
  if (!items.length) return null
  return <section className="mt-14 rounded-panel bg-tint p-6 sm:p-8"><h2 className="h-sub">Sources</h2><ul className="mt-4 space-y-2.5">{items.map(([title, publisher, url]) => <li key={url} className="leading-7"><a href={url} target="_blank" rel="noopener noreferrer" className="font-medium text-electric underline underline-offset-4">{title}<span className="sr-only"> (opens in a new tab)</span></a>, {publisher}</li>)}</ul></section>
}
