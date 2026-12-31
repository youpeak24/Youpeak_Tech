/** Verified company facts. Plain data (no UI imports) so the API functions and SEO code can share it. */
export const company = {
  legalName: 'YOUPEAK TECHNOLOGIES PRIVATE LIMITED',
  brandName: 'Youpeak Tech',
  phoneDisplay: '+91 93849 57775',
  phoneE164: '+919384957775',
  phoneTel: 'tel:+919384957775',
  email: 'info@youpeaktech.com',
  emailMailto: 'mailto:info@youpeaktech.com',
  whatsappUrl: 'https://wa.me/919384957775',
  street: 'Unit 101, Oxford Towers, 139/88, Hal Old Airport, H.A.L II Stage, Bangalore North',
  address: 'Unit 101, Oxford Towers, 139/88, Hal Old Airport, H.A.L II Stage, Bangalore North, Bangalore- 560008, Karnataka',
  cin: 'U63120KA2026PTC228028',
  pan: 'AACCY2908A',
  tan: 'BLRY04289F',
  hours: 'Monday – Saturday: 9:00 AM – 6:00 PM IST',
  ceo: { name: 'S Vijay Krishnan', role: 'Chief Executive Officer', url: 'https://vijaykrishnan.in/' },
}

export const socialLinks = [
  { name: 'Instagram', url: 'https://www.instagram.com/youpeaktech/' },
  { name: 'YouTube', url: 'https://www.youtube.com/@YoupeakTech' },
  { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61595378317942' },
]

/** WhatsApp link with an opening message, so the team knows what the visitor was reading about. */
export const whatsappLink = (topic) =>
  `${company.whatsappUrl}?text=${encodeURIComponent(topic ? `Hi Youpeak Tech, I'd like to discuss ${topic}.` : "Hi Youpeak Tech, I'd like to discuss a project.")}`
