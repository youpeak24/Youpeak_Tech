/**
 * The nine services: names, short copy and scope. Plain data, shared by the site, the SEO module and
 * the chat assistant. Long-form page content lives in serviceDetails.js so it only loads where needed.
 */
export const serviceGroups = [
  { id: 'build', title: 'Build', text: 'Products your customers and your team use every day.' },
  { id: 'design', title: 'Design and sell', text: 'How your business looks, feels and takes orders.' },
  { id: 'run', title: 'Automate and run', text: 'Less manual work, and systems that stay up.' },
]

export const services = [
  {
    slug: 'web-development', group: 'build', title: 'Web Development',
    text: 'Fast, responsive websites and web applications that are easy to use and easy to update.',
    items: ['Business Websites', 'Corporate Websites', 'Landing Pages', 'Web Applications', 'Website Redesign', 'Website Maintenance'],
    seoTitle: 'Website Development Company in Bangalore | Youpeak Tech',
    seoDescription: 'Business websites, landing pages and web applications built in Bangalore with React: responsive, search-ready and easy to maintain. See live examples.',
  },
  {
    slug: 'software-development', group: 'build', title: 'Software Development',
    text: 'Custom software shaped around the way your business already works.',
    items: ['Business Software', 'Management Systems', 'Internal Applications', 'CRM Solutions', 'Workflow Systems', 'Custom Platforms'],
    seoTitle: 'Custom Software Development in Bangalore, Karnataka',
    seoDescription: 'Custom business software, CRMs, management systems and internal tools, planned around your workflow by Youpeak Tech, a software company in Bangalore.',
  },
  {
    slug: 'mobile-app-development', group: 'build', title: 'Mobile App Development',
    text: 'Android, iOS and cross-platform apps for customers, staff and field teams.',
    items: ['Android Applications', 'iOS Applications', 'Cross-Platform Applications', 'Business Applications', 'Customer Applications'],
    seoTitle: 'Mobile App Development Company in Bangalore | Youpeak Tech',
    seoDescription: 'Android, iOS and cross-platform app development in Bangalore. How we scope, design, test and publish business and customer apps.',
  },
  {
    slug: 'ui-ux-design', group: 'design', title: 'UI/UX Design',
    text: 'Interfaces planned around real tasks, tested as prototypes before anyone writes code.',
    items: ['Website Design', 'App Design', 'Wireframes', 'User Flows', 'Interactive Prototypes', 'Interface Redesign'],
    seoTitle: 'UI/UX Design Services for Websites and Apps | Youpeak Tech',
    seoDescription: 'User flows, wireframes, interactive prototypes and interface design for websites and apps. Settle the experience before development starts.',
  },
  {
    slug: 'e-commerce-development', group: 'design', title: 'E-Commerce Development',
    text: 'Online stores where products are easy to find, buy and manage.',
    items: ['Online Stores', 'Product Catalogues', 'Shopping Cart', 'Order Management', 'Customer Accounts', 'Payment Integration'],
    seoTitle: 'E-Commerce Website Development in Bangalore | Youpeak Tech',
    seoDescription: 'Online stores with product catalogues, cart, payments, customer accounts and order management, designed for shoppers in India and beyond.',
  },
  {
    slug: 'branding', group: 'design', title: 'Branding',
    text: 'A consistent identity across your logo, website and social channels.',
    items: ['Brand Identity', 'Logo Design', 'Digital Branding', 'Social Media Branding', 'Website Branding'],
    seoTitle: 'Branding and Logo Design for Digital Businesses | Youpeak Tech',
    seoDescription: 'Logo design, brand identity and digital brand guidelines that stay consistent from your website to your social media profiles.',
  },
  {
    slug: 'ai-automation', group: 'run', title: 'AI & Automation',
    text: 'Assistants and automated workflows that take repetitive work off your team.',
    items: ['Workflow Automation', 'AI Assistants', 'Chatbots', 'Business Automation', 'System Integration'],
    seoTitle: 'AI Automation Company in Bangalore | Youpeak Tech',
    seoDescription: 'Workflow automation, AI assistants and chatbots for businesses in Bangalore. Start with one measurable process and keep people in control.',
  },
  {
    slug: 'cloud-solutions', group: 'run', title: 'Cloud Solutions',
    text: 'Hosting, deployment and databases set up so releases are routine.',
    items: ['Cloud Deployment', 'Application Hosting', 'Database Setup', 'System Configuration', 'Maintenance'],
    seoTitle: 'Cloud Hosting, Deployment and Database Setup | Youpeak Tech',
    seoDescription: 'Cloud deployment, application hosting, database setup and ongoing maintenance for websites, apps and business software.',
  },
  {
    slug: 'technical-solutions', group: 'run', title: 'Technical Solutions',
    text: 'Integrations, fixes and performance work for systems you already have.',
    items: ['API Integration', 'System Integration', 'Technical Support', 'Existing System Improvements', 'Performance Improvements', 'Custom Requirements'],
    seoTitle: 'API Integration and Technical Support Services | Youpeak Tech',
    seoDescription: 'API and system integration, performance improvements and technical support for websites and software you already run, including inherited code.',
  },
]

export const servicePath = (slug) => `/services/${slug}`
export const getService = (slug) => services.find((s) => s.slug === slug)
