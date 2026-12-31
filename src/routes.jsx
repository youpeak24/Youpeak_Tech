import { matchPath } from 'react-router-dom'
import { articles } from './data/articles'
import { lazyPage } from './lib/lazyPage'

const Home = lazyPage(() => import('./pages/Home'))
const About = lazyPage(() => import('./pages/About'))
const Services = lazyPage(() => import('./pages/Services'))
const ServicePage = lazyPage(() => import('./pages/ServicePage'))
const Projects = lazyPage(() => import('./pages/Projects'))
const ProjectPage = lazyPage(() => import('./pages/ProjectPage'))
const Industries = lazyPage(() => import('./pages/Industries'))
const Insights = lazyPage(() => import('./pages/Insights'))
const ArticlePage = lazyPage(() => import('./pages/ArticlePage'))
const Contact = lazyPage(() => import('./pages/Contact'))
const Privacy = lazyPage(() => import('./pages/Privacy'))
const Terms = lazyPage(() => import('./pages/Terms'))
const NotFound = lazyPage(() => import('./pages/NotFound'))

const files = import.meta.glob('./content/insights/*.jsx')
const bodies = Object.fromEntries(articles.map(({ slug }) => [slug, lazyPage(files[`./content/insights/${slug}.jsx`])]))

/** `source` is the file whose chunk the prerendered page preloads. */
export const routes = [
  { path: '/', element: <Home />, preload: Home.preload, source: 'src/pages/Home.jsx' },
  { path: '/about', element: <About />, preload: About.preload, source: 'src/pages/About.jsx' },
  { path: '/services', element: <Services />, preload: Services.preload, source: 'src/pages/Services.jsx' },
  { path: '/services/:slug', element: <ServicePage />, preload: ServicePage.preload, source: 'src/pages/ServicePage.jsx' },
  { path: '/projects', element: <Projects />, preload: Projects.preload, source: 'src/pages/Projects.jsx' },
  { path: '/projects/:slug', element: <ProjectPage />, preload: ProjectPage.preload, source: 'src/pages/ProjectPage.jsx' },
  { path: '/industries', element: <Industries />, preload: Industries.preload, source: 'src/pages/Industries.jsx' },
  { path: '/insights', element: <Insights />, preload: Insights.preload, source: 'src/pages/Insights.jsx' },
  { path: '/insights/:slug', element: <ArticlePage bodies={bodies} />, preload: ({ slug } = {}) => Promise.all([ArticlePage.preload(), bodies[slug]?.preload()]), source: 'src/pages/ArticlePage.jsx' },
  { path: '/contact', element: <Contact />, preload: Contact.preload, source: 'src/pages/Contact.jsx' },
  { path: '/privacy', element: <Privacy />, preload: Privacy.preload, source: 'src/pages/Privacy.jsx' },
  { path: '/terms', element: <Terms />, preload: Terms.preload, source: 'src/pages/Terms.jsx' },
  { path: '*', element: <NotFound />, preload: NotFound.preload, source: 'src/pages/NotFound.jsx' },
]

export function matchRoute(pathname) {
  for (const route of routes) {
    const match = matchPath({ path: route.path, end: true }, pathname)
    if (match) return { route, params: match.params }
  }
  return { route: routes.at(-1), params: {} }
}

/** Unknown service, project and article addresses render NotFound inside their page, so load that as well. */
export function preloadRoute(pathname) {
  const { route, params } = matchRoute(pathname)
  return Promise.all([route.preload(params), params.slug ? NotFound.preload() : null])
}
