import LegalPage from '../components/LegalPage'
import { company } from '../data/company'

const sections = [
  ['Website usage', `You may use this website for lawful purposes and to learn about or enquire about ${company.brandName} services. Do not misuse, disrupt or attempt unauthorized access to the website.`],
  ['Services', 'Descriptions on this website provide general information. The scope, timeline, deliverables and other terms for any service will be agreed separately for each engagement.'],
  ['Intellectual property', `Unless stated otherwise, the website content, visual design and brand elements belong to ${company.legalName} or their respective licensors and may not be copied or reused without permission.`],
  ['Project enquiries', 'Submitting an enquiry does not create a service agreement or guarantee that a project will be accepted. Any engagement begins only after both parties agree to its terms.'],
  ['Client responsibilities', 'Clients are responsible for providing accurate requirements, necessary content, timely feedback and permission to use any materials they supply.'],
  ['Third-party services', 'Some projects may depend on third-party platforms, hosting providers, software or payment services. Their own terms, availability and charges may apply.'],
  ['Chat assistant and articles', 'Replies from the chat assistant are generated automatically and may contain mistakes. Articles provide general information and are not legal, financial or professional advice.'],
  ['External links', `Links to external websites are provided for convenience. ${company.brandName} does not control and is not responsible for external content or services.`],
  ['Website availability', 'Reasonable efforts may be made to keep the website available, but uninterrupted or error-free access is not guaranteed.'],
  ['Limitations', `Information on this website is general and may change. To the extent permitted by applicable law, ${company.legalName} is not responsible for losses caused solely by reliance on general website content.`],
  ['Changes to terms', 'These terms may be updated from time to time. The current version will be published on this page.'],
]
export default function Terms() {
  return <LegalPage path="/terms" title="Terms & Conditions" updated="1 January 2027" intro={`General terms for using the ${company.brandName} website and making service enquiries with ${company.legalName}.`} sections={sections} />
}
