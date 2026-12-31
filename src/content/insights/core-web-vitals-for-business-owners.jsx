import { Link } from 'react-router-dom'

const rows = [
  ['LCP', 'How soon the main content appears', '2.5 seconds or less'],
  ['INP', 'How quickly the page responds to a tap or key press', '200 milliseconds or less'],
  ['CLS', 'How much the layout jumps around', '0.1 or less'],
]

export default function Body() {
  return <>
    <p><strong>Core Web Vitals are three measurements Google uses to describe how a page feels to visitors: loading (LCP), responsiveness (INP) and visual stability (CLS).</strong> A page passes when at least 75% of visits meet the recommended level for all three.</p>

    <h2>The three measurements</h2>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Core Web Vitals thresholds">
      <table>
        <thead><tr><th scope="col">Metric</th><th scope="col">What it measures</th><th scope="col">Good</th></tr></thead>
        <tbody>{rows.map(([a, b, c]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
      </table>
    </div>

    <h2>How to check your site for free</h2>
    <ol>
      <li>Open PageSpeed Insights and enter your address.</li>
      <li>Look at the top section first. It shows what real Chrome users experienced over the previous 28 days, if your site has enough visits.</li>
      <li>Treat the lab score underneath as a tool for finding causes. It is one simulated visit, not your audience.</li>
      <li>Repeat for a service page and a product or article page. Home pages are rarely typical.</li>
    </ol>
    <p>Search Console also groups your pages by status, which helps when one template causes most of the trouble.</p>

    <h2>What usually fixes each one</h2>
    <h3>Slow LCP</h3>
    <p>The usual causes are a very large banner image, a slow server or fonts and scripts that hold up the page. Ask for correctly sized images in a modern format, and for the main image to load first.</p>
    <h3>Poor INP</h3>
    <p>The browser is busy running JavaScript when someone taps. Chat widgets, tag managers and heavy sliders are common culprits. Remove what you do not use before optimising what is left.</p>
    <h3>High CLS</h3>
    <p>Something loads late and pushes the page down. Reserve space for images, embeds and banners by giving them fixed dimensions.</p>

    <h2>How much does it matter for rankings?</h2>
    <p>Google’s ranking systems do use Core Web Vitals, but a fast page with a weak answer will not outrank a better one because of speed. The stronger argument is commercial: people leave slow pages, and you have often paid to bring them there.</p>

    <h2>What to ask your developer</h2>
    <ul>
      <li>Which template has the worst real-user numbers, and why?</li>
      <li>How much JavaScript do we load, and which parts are from other companies?</li>
      <li>What will you change first, and how will we know it worked?</li>
    </ul>
    <p>If you would like a second opinion, <Link to="/services/technical-solutions">performance work on existing sites</Link> is one of our services.</p>
  </>
}
export const sources = [
  ['Web Vitals', 'web.dev', 'https://web.dev/articles/vitals'],
  ['Interaction to Next Paint (INP)', 'web.dev', 'https://web.dev/articles/inp'],
  ['PageSpeed Insights', 'Google', 'https://pagespeed.web.dev/'],
]
