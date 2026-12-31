import { Link } from 'react-router-dom'
import { breadcrumbTrail } from '../seo/seo'

export default function Breadcrumbs({ path }) {
  const trail = breadcrumbTrail(path)
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-x-2 whitespace-nowrap text-sm text-muted">
        {trail.map(([to, label], i) => (
          <li key={to} className={i === trail.length - 1 ? 'flex min-w-0 items-center gap-2' : 'flex shrink-0 items-center gap-2'}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {i < trail.length - 1 ? <Link to={to} className="underline-offset-4 hover:underline">{label}</Link> : <span aria-current="page" className="truncate font-medium text-current">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
