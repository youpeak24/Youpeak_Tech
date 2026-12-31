import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { matchRoute, preloadRoute } from './routes'

export async function render(url) {
  await preloadRoute(url)
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>)
}
export const sourceOf = (url) => matchRoute(url).route.source

export { PAGES, NOT_FOUND, SITE, buildHead, renderHeadHtml, buildSitemap, buildLlmsTxt } from './seo/seo'
