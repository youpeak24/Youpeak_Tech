import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
<<<<<<< HEAD
import { matchRoute, preloadRoute } from './routes'

export async function render(url) {
  await preloadRoute(url)
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>)
}
export const sourceOf = (url) => matchRoute(url).route.source

export { PAGES, NOT_FOUND, SITE, buildHead, renderHeadHtml, buildSitemap, buildLlmsTxt } from './seo/seo'
=======

export function render(url) {
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>)
}

export { PAGES, NOT_FOUND, SITE, buildHead, renderHeadHtml, buildSitemap, buildLlmsTxt, indexablePaths } from './seo/seo'
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
