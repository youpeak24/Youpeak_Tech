import { Link } from 'react-router-dom'

export default function ArticleCard({ article, as: Heading = 'h3' }) {
  return (
    <article className="group relative border-t py-7">
      <p className="text-sm text-muted">{article.category}, {article.minutes} min read</p>
      <Heading className="h-sub mt-2 transition group-hover:text-electric"><Link to={`/insights/${article.slug}`} className="after:absolute after:inset-0">{article.title}</Link></Heading>
      <p className="mt-2 max-w-[60ch] leading-7 text-muted">{article.summary}</p>
    </article>
  )
}
