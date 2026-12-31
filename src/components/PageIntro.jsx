import Breadcrumbs from './Breadcrumbs'

/** Opening block of light inner pages. The top padding clears the fixed header. */
export default function PageIntro({ path, title, text, children }) {
  return (
    <section className="contours">
      <div className="shell pb-12 pt-24 sm:pb-16 sm:pt-32 lg:pb-20">
        <Breadcrumbs path={path} />
        <h1 className="h-page mt-6 sm:mt-8 max-w-4xl">{title}</h1>
        {text && <p className="lede mt-4 sm:mt-6 max-w-2xl">{text}</p>}
        {children}
      </div>
    </section>
  )
}
