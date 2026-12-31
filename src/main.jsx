<<<<<<< HEAD
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/inter/wght.css'
import '@fontsource-variable/manrope/wght.css'
import './index.css'
import App from './App'
import { preloadRoute } from './routes'

const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>
const root = document.getElementById('root')

// Production pages are prerendered (see scripts/prerender.mjs), so hydrate them once the page's own code is
// ready. In `vite dev` the root is empty, so render from scratch.
if (root.firstElementChild) preloadRoute(window.location.pathname).then(() => hydrateRoot(root, app))
else createRoot(root).render(app)

// Offline page and installability. The browser offers installation itself, so there is no prompt.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
}
=======
import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'
import 'aos/dist/aos.css'

const app = <React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>
const root = document.getElementById('root')

// Production pages are prerendered (see scripts/prerender.mjs), so hydrate them.
// In `vite dev` the root is empty, so render from scratch.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
