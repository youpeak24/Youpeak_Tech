import { Link } from 'react-router-dom'

const rows = [
  ['Upfront cost', 'Low. You pay a subscription.', 'Higher. You pay for design and development.'],
  ['Cost over time', 'Grows with users, tiers and add-ons.', 'Hosting, maintenance and the changes you choose.'],
  ['Time to start', 'Days to weeks, including setup.', 'Longer. A first release has to be built.'],
  ['Fit', 'You adapt to the product.', 'The product adapts to you.'],
  ['Integrations', 'Whatever the vendor supports.', 'Anything with a usable API.'],
  ['Changes', 'On the vendor’s roadmap.', 'On yours, if you budget for them.'],
  ['Main risk', 'Price rises, lock-in or a discontinued product.', 'Unclear scope, or depending on one supplier.'],
]

export default function Body() {
  return <>
    <p><strong>Choose off-the-shelf software when your need is common and a product covers most of it. Choose custom software when the process is what sets you apart, or when the gaps between products cost you significant time or revenue.</strong> Many businesses need both, joined together.</p>

    <h2>Side by side</h2>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Comparison table">
      <table>
        <thead><tr><th scope="col">Factor</th><th scope="col">Off-the-shelf</th><th scope="col">Custom</th></tr></thead>
        <tbody>{rows.map(([a, b, c]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
      </table>
    </div>

    <h2>Five questions that usually settle it</h2>
    <h3>Would a competitor run this process the same way?</h3>
    <p>Payroll, email and accounting are much the same everywhere, so buy them. If the way you quote, schedule or fulfil work is why customers choose you, forcing it into a standard product can wear that advantage away.</p>
    <h3>What are the workarounds costing?</h3>
    <p>Count the hours spent each week on copying between systems, correcting errors and maintaining side spreadsheets. Multiply by a year. That figure is the budget you are already spending.</p>
    <h3>Have you tried the settings you already have?</h3>
    <p>Teams often use a fraction of what they pay for. Half a day with the documentation is worth spending before you commission anything.</p>
    <h3>Can the missing piece be small?</h3>
    <p>Sometimes the answer is a standard product plus one custom tool or integration. It is cheaper than a full system and easier to replace.</p>
    <h3>Who will look after it?</h3>
    <p>Custom software needs an owner in your business and a maintenance budget. If nobody can take that role, a managed product is the safer choice.</p>

    <h2>How to lower the risk of going custom</h2>
    <ul>
      <li>Start with one process and a small first release.</li>
      <li>Agree in writing who owns the code, the accounts and the data.</li>
      <li>Ask for widely used technologies, so another team could take over.</li>
      <li>See working software at regular intervals, not only at the end.</li>
    </ul>

    <h2>How to lower the risk of buying</h2>
    <ul>
      <li>Export your data during the trial. If you cannot get it out, reconsider.</li>
      <li>Price the plan you will need in two years, not the one on offer today.</li>
      <li>Test your most awkward real case, not the demonstration.</li>
    </ul>
    <p>If you are leaning towards custom, a short brief will tell you quickly whether the numbers work. We explain how in <Link to="/insights/how-to-write-a-software-project-brief">how to write a software project brief</Link>.</p>
  </>
}
export const sources = []
