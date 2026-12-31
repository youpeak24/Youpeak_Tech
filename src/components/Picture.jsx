/** Project screenshot in AVIF or WebP at the right size, with the original JPG as a fallback. */
export default function Picture({ project, sizes, priority = false, className = '', alt }) {
  const base = project.image.replace(/\.jpg$/, '')
  const set = (ext) => [480, 800, 1200].map((w) => `${base}-${w}.${ext} ${w}w`).join(', ')
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img src={project.image} alt={alt ?? `Home page of the ${project.title} website`} width="1200" height="675" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined} decoding={priority ? 'sync' : 'async'} className={className} />
    </picture>
  )
}
