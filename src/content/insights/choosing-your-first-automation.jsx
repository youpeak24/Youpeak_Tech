import { Link } from 'react-router-dom'

const rows = [
  ['Volume', 'A few times a month', 'Many times a day'],
  ['Rules', 'Depends on experience', 'Could be written on one page'],
  ['Risk', 'A mistake costs money or trust', 'A mistake is easy to undo'],
  ['Checking', 'Hard to tell if it is right', 'Right or wrong at a glance'],
  ['Access', 'Lives in paper or a closed system', 'Available through email, a form or an API'],
]

export default function Body() {
  return <>
    <p><strong>The best first process to automate is frequent, follows clear rules, is cheap to get wrong and easy to check.</strong> Enquiry sorting, document data entry and routine follow-ups usually qualify. Pricing decisions, complaints and anything legal usually do not.</p>

    <h2>Score your candidates</h2>
    <p>List the tasks your team complains about. Give each one 1 to 5 points on the factors below, where 5 is closest to the right-hand column, then add them up. Start with the highest total.</p>
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scoring table">
      <table>
        <thead><tr><th scope="col">Factor</th><th scope="col">1 point looks like</th><th scope="col">5 points looks like</th></tr></thead>
        <tbody>{rows.map(([a, b, c]) => <tr key={a}><td><strong>{a}</strong></td><td>{b}</td><td>{c}</td></tr>)}</tbody>
      </table>
    </div>
    <p>If a task scores low on risk, leave it out for now, whatever its total. A first project should not be able to cause serious harm.</p>

    <h2>Does it need AI at all?</h2>
    <p>If the input is structured, such as a form or a spreadsheet, ordinary automation is cheaper and more predictable. AI earns its place when the input is messy: free-text emails, scanned documents or questions phrased in a hundred ways.</p>
    <p>A good design often uses both. A language model reads the message and suggests a category, and fixed rules decide what happens next.</p>

    <h2>Run a small pilot</h2>
    <ol>
      <li><strong>Measure today.</strong> Record how long the task takes and how often it goes wrong.</li>
      <li><strong>Collect real examples.</strong> Fifty past cases, including the odd ones, will teach you more than a demonstration.</li>
      <li><strong>Run it beside the manual process.</strong> The system suggests and a person decides.</li>
      <li><strong>Compare.</strong> Look at time saved after checking, not before.</li>
      <li><strong>Decide.</strong> Expand it, adjust it or stop.</li>
    </ol>

    <h2>Limits to set from the start</h2>
    <ul>
      <li><strong>Approval.</strong> Name the actions that always need a person, such as refunds, contracts and deletions.</li>
      <li><strong>Data.</strong> List what may be sent to an outside AI provider, and what may not.</li>
      <li><strong>Untrusted text.</strong> Emails and documents can contain instructions meant to mislead an assistant. OWASP lists this problem, prompt injection, among the main risks for language model applications.</li>
      <li><strong>Logs.</strong> Keep a record of what the system did, so you can review and correct it.</li>
      <li><strong>An owner.</strong> One person checks quality every month.</li>
    </ul>
    <p>For a more formal approach, the NIST AI Risk Management Framework is free and works for organisations of any size.</p>
    <p>If you have a process in mind, our <Link to="/services/ai-automation">AI and automation</Link> page explains how we would approach it.</p>
  </>
}
export const sources = [
  ['Top 10 for Large Language Model Applications', 'OWASP', 'https://owasp.org/www-project-top-10-for-large-language-model-applications/'],
  ['AI Risk Management Framework', 'NIST', 'https://www.nist.gov/itl/ai-risk-management-framework'],
]
