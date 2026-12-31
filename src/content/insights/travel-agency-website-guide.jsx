import { Link } from 'react-router-dom'

export default function Body() {
  return <>
    <p><strong>A travel agency website wins enquiries when visitors can find a trip by the way they think about it, see what is included without calling, and ask a question in a few taps.</strong> Everything else is decoration.</p>
    <p>This guide draws on our work on <Link to="/projects/vk-vacations">VK Vacations</Link>, a site covering Indian and international holidays, honeymoons and temple tours.</p>

    <h2>Organise trips the way travellers think</h2>
    <p>Internal categories such as “FIT” or “inbound” mean nothing to a visitor. People usually start from one of three places:</p>
    <ul>
      <li><strong>A destination:</strong> “Kerala in December.”</li>
      <li><strong>An occasion:</strong> honeymoon, family holiday, pilgrimage, school trip.</li>
      <li><strong>A limit:</strong> five days, or a fixed budget.</li>
    </ul>
    <p>Offer destination and occasion in the main menu, and use a short search or filter for dates and budget. Each package can appear under more than one heading, but it should keep a single address.</p>

    <h2>What belongs on a package page</h2>
    <ol>
      <li>Route, number of nights and the months it suits.</li>
      <li>A starting price with what it assumes, or a clear reason why the price is on request.</li>
      <li>A day-by-day plan.</li>
      <li>What is included and what is not, side by side.</li>
      <li>Hotel category, transport and meals.</li>
      <li>Visa or document notes for international trips.</li>
      <li>Cancellation terms in plain language.</li>
      <li>An enquiry button that carries the package name with it.</li>
    </ol>
    <p>The second and seventh items are the ones agencies tend to leave out, and the ones travellers ask about first.</p>

    <h2>Make asking easy</h2>
    <p>Ask for destination, month, number of travellers and a phone number. The rest can wait for the conversation. Offer WhatsApp beside the form, with the trip name already in the message, so nobody has to explain what they were looking at.</p>
    <p>An AI assistant can answer routine questions about seasons, inclusions and documents outside office hours. Keep it to information you have approved, and pass anything about price, availability or refunds to a person.</p>

    <h2>Photos without the wait</h2>
    <p>Travel sites depend on photography, which also makes them slow. Serve images in the size each screen needs, load the ones below the fold later, and avoid opening with an autoplaying video on mobile. Our guide to <Link to="/insights/core-web-vitals-for-business-owners">Core Web Vitals</Link> explains how to measure the result.</p>

    <h2>Trust, without exaggeration</h2>
    <p>Show your registered name, office address, phone number, policies and photographs of real departures. Publish reviews only if they can be traced to a real traveller. Unsupported ratings do more harm than showing none.</p>

    <h2>After the enquiry</h2>
    <p>Decide who receives it, how quickly they reply and where it is recorded. A simple pipeline of new, quoted, confirmed and travelled will show you which pages bring bookings and not only visits. <Link to="/services/ai-automation">Automation</Link> can handle the acknowledgement and the reminders.</p>
  </>
}
export const sources = []
