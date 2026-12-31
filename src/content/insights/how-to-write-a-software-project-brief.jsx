import { Link } from 'react-router-dom'

export default function Body() {
  return <>
    <p><strong>A good software brief describes the problem, the people who have it, what must be possible at the end, and the limits you are working within. One page is enough.</strong> It does not need to name technologies or describe screens.</p>
    <p>Quotes for the same project can vary widely because each supplier fills the gaps with different assumptions. A clear brief removes the gaps, so you compare like with like.</p>

    <h2>What to include</h2>
    <h3>The problem, in one paragraph</h3>
    <p>“We need an app” is a solution. “Our technicians phone the office for every job, and we lose about an hour a day per person” is a problem. The second version lets a supplier suggest something better or cheaper.</p>
    <h3>Who will use it</h3>
    <p>List each group, roughly how many people, and the device they will hold. A tool for five office staff and a tool for five thousand customers are different projects.</p>
    <h3>What must be possible</h3>
    <p>Write tasks, not features: “A manager can approve a quotation from a phone.” Mark each one as essential, useful or later. If everything is essential, nothing has been decided.</p>
    <h3>What it has to connect to</h3>
    <p>Name the accounting package, payment provider, website or spreadsheet. Integrations are a common reason for estimates to grow.</p>
    <h3>What already exists</h3>
    <p>Branding, content, code, data and domain names. Say who holds the passwords.</p>
    <h3>Limits</h3>
    <p>A date that cannot move, with the reason. Any rules you must follow. A budget range, even a wide one: it tells the supplier which kind of solution to propose.</p>
    <h3>How you will decide</h3>
    <p>Who signs off, when, and what matters most among price, speed and experience.</p>

    <h2>A template to copy</h2>
    <div className="panel border p-6 text-base leading-7 sm:p-8">
      <p><strong>Project name:</strong></p>
      <p><strong>The problem we want to solve:</strong></p>
      <p><strong>Who will use it, and how many people:</strong></p>
      <p><strong>Essential tasks (up to seven):</strong></p>
      <p><strong>Useful but not essential:</strong></p>
      <p><strong>Must connect to:</strong></p>
      <p><strong>What we already have:</strong></p>
      <p><strong>Deadline and reason:</strong></p>
      <p><strong>Budget range:</strong></p>
      <p><strong>Decision maker and decision date:</strong></p>
      <p><strong>How we will know it worked:</strong></p>
    </div>

    <h2>What to look for in the replies</h2>
    <ul>
      <li><strong>Questions.</strong> A supplier who asks none has probably guessed.</li>
      <li><strong>Assumptions in writing.</strong> They show what is not included.</li>
      <li><strong>A first stage.</strong> Large projects should offer something usable early.</li>
      <li><strong>Life after launch.</strong> Hosting, support and ownership should all be covered.</li>
    </ul>
    <p>Have a brief ready, or half of one? <Link to="/contact">Send it to us</Link> and we will reply with questions before we reply with a number.</p>
  </>
}
export const sources = []
