import LegalPage from '../components/LegalPage'
import { company } from '../data/company'

const sections = [
  ['Introduction', 'This Privacy Policy explains how information may be collected and used when you visit the Youpeak Tech website, send an enquiry or use the chat assistant.'],
  ['Information collected', 'We may collect information you choose to provide and limited technical data generated when you use the website.'],
  ['Enquiry form', ['When you submit the enquiry form, the information may include your name, email address, phone number, company name, selected service and project details.', 'The form is delivered to our team by email through Resend, an email delivery provider.']],
  ['Chat assistant', ['The assistant on this website is an AI system. Messages you type are sent to our server and to Groq, an AI service provider, to generate a reply. Please do not enter passwords, payment details or other sensitive information.', 'Your conversation is also kept in your own browser for the current session so that it survives a page reload. It is removed when you close the tab or start a new conversation.']],
  ['How information is used', 'Information may be used to respond to enquiries, discuss requested services, improve the website and maintain appropriate business records.'],
  ['Cookies and analytics', ['The website does not need cookies for its basic operation.', 'If analytics is enabled, Google Analytics is loaded only after you choose “Allow”. It records pages viewed and actions such as sending an enquiry or tapping a phone number. It does not record what you type into forms. Your choice is stored in your browser, and clearing the site data in your browser resets it. Global Privacy Control and Do Not Track signals are treated as a refusal.'], 'analytics'],
  ['Third-party services', 'The website is hosted by Vercel. Other service providers may be used for email delivery, the chat assistant and website analytics, as described above. Their handling of information is governed by their own terms and privacy practices.'],
  ['Data security', 'Reasonable measures may be used to protect submitted information. However, no internet transmission or storage method can be guaranteed to be completely secure.'],
  ['External links', 'The website may contain links to third-party websites. Youpeak Tech is not responsible for the content or privacy practices of those websites.'],
  ['Your rights', `Depending on applicable law, you may have rights regarding your personal information. You may contact ${company.legalName} to ask about information submitted through this website.`],
  ['Policy updates', 'This policy may be updated when the website, services or applicable requirements change. The latest version will be published on this page.'],
]
export default function Privacy() {
  return <LegalPage path="/privacy" title="Privacy Policy" updated="1 January 2027" intro={`How information is handled by ${company.legalName}.`} sections={sections} />
}
