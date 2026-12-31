import { lazy, useState } from 'react'

/**
 * React.lazy with a preload() that makes the component available synchronously.
 *
 * The server and the first client render await preload(), so prerendered pages contain full HTML and hydrate
 * without a loading state. Every other page is still its own download.
 */
export function lazyPage(load) {
  let Resolved = null
  let module = null
  let pending = null
  const preload = () => (pending ??= load().then((m) => { Resolved = m.default; module = m; return m }, (error) => { pending = null; throw error }))
  const Deferred = lazy(preload)
  function Page(props) {
    // Decided once per mount: swapping component types later would remount the page and lose its state.
    const [Component] = useState(() => Resolved ?? Deferred)
    return <Component {...props} />
  }
  Page.preload = preload
  Page.loaded = () => module
  return Page
}
