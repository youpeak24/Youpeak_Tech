/**
<<<<<<< HEAD
 * Contact form rules shared by the browser (src/components/EnquiryForm.jsx) and the server (api/contact.js),
=======
 * Contact form rules shared by the browser (src/pages/Contact.jsx) and the server (api/contact.js),
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
 * so both always agree on what a valid enquiry is. Keep this file free of imports and browser/Node APIs.
 */

export const CONTACT_LIMITS = { name: 100, email: 254, phone: 25, company: 120, service: 100, details: 5000 }

/** Hidden field that people never see. Anything typed into it comes from a bot. */
export const HONEYPOT_FIELD = 'hp_reference'

// No spaces or characters that could smuggle a second address into the Reply-To header.
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/
const PHONE_CHARS = /^\+?[\d\s().-]+$/

const text = (value) => (typeof value === 'string' ? value : '')
const singleLine = (value) => text(value).replace(/[\p{Cc}\s]+/gu, ' ').trim()
const multiLine = (value) => text(value).replace(/\r\n?/g, '\n').replace(/[^\P{Cc}\n\t]/gu, '').trim()

/** Returns exactly the known fields, as trimmed strings. Anything else in the input is dropped. */
export function cleanContact(input) {
  const data = input && typeof input === 'object' ? input : {}
  return {
    name: singleLine(data.name),
    email: singleLine(data.email),
    phone: singleLine(data.phone),
    company: singleLine(data.company),
    service: singleLine(data.service),
    details: multiLine(data.details),
  }
}

/** Takes the output of cleanContact and returns { field: message } for every problem found. */
export function validateContact(data) {
  const errors = {}
  const digits = data.phone.replace(/\D/g, '').length

  if (!data.name) errors.name = 'Please enter your full name.'
  if (!data.email) errors.email = 'Please enter your email address.'
  else if (!EMAIL.test(data.email)) errors.email = 'Please enter a valid email address.'
  if (!data.phone) errors.phone = 'Please enter your phone number.'
  else if (!PHONE_CHARS.test(data.phone) || digits < 7 || digits > 15) errors.phone = 'Please enter a valid phone number.'
  if (!data.service) errors.service = 'Please select a service.'
  if (!data.details) errors.details = 'Please tell us about your project.'

  for (const [field, max] of Object.entries(CONTACT_LIMITS)) {
    if (!errors[field] && data[field].length > max) errors[field] = `Please keep this under ${max} characters.`
  }
  return errors
}
