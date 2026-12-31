import { company } from './company.js'

/** Company-level questions, answered only with published facts. */
export const companyFaqs = [
  { q: 'What does Youpeak Tech do?', a: 'Youpeak Tech is a technology company that builds websites, custom software, mobile apps, online stores and automation for businesses. It also provides UI/UX design, branding, cloud setup and technical support.' },
  { q: 'Where is Youpeak Tech located?', a: `The registered office is at ${company.address}, India. Business hours are Monday to Saturday, 9:00 AM to 6:00 PM IST.` },
  { q: 'What services does Youpeak Tech provide?', a: 'Nine services: web development, software development, mobile app development, UI/UX design, e-commerce development, AI and automation, cloud solutions, branding, and technical solutions such as integrations and performance work.' },
  { q: 'How does the development process work?', a: 'Projects move through seven stages: discover, plan, design, develop, test, launch and support. You review the scope before design starts and the design before development starts, so changes happen while they are still inexpensive.' },
  { q: 'What technologies does the company use?', a: 'Our published projects use React, TypeScript, Vite, Tailwind CSS, GSAP, React Native, Firebase, Express and Prisma. The choice for a new project depends on its requirements and who will maintain it.' },
  { q: 'How can a business request a project quotation?', a: `Send the enquiry form with a short description of what you need, call or WhatsApp ${company.phoneDisplay}, or email ${company.email}. Cost and timeline depend on scope, so we estimate after understanding the requirement.` },
]
