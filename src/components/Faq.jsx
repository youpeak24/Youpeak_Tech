import { Plus } from 'lucide-react'

/** Native disclosure elements: they work without JavaScript and the answers stay in the HTML. */
export default function Faq({ items }) {
  return (
    <div className="divide-y border-y">
      {items.map(({ q, a }) => (
        <details key={q} className="group">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-5 font-display text-lg font-semibold tracking-[-0.01em] transition hover:text-electric sm:text-xl">
            <h3>{q}</h3>
            <Plus size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-electric transition duration-300 ease-out group-open:rotate-45" />
          </summary>
          <p className="max-w-[65ch] pb-7 leading-7 text-muted">{a}</p>
        </details>
      ))}
    </div>
  )
}
