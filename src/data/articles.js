/** Article metadata. The body of each article is src/content/insights/<slug>.jsx. */
export const articles = [
  { slug: 'website-redesign-checklist', category: 'Website development', title: 'Website redesign checklist: how to keep your search rankings', description: 'A step-by-step website redesign checklist covering address inventories, 301 redirects, content, launch checks and what to watch in Search Console afterwards.', summary: 'Most traffic losses after a redesign trace back to a handful of skipped steps. Here they are, in order.', minutes: 6, services: ['web-development', 'technical-solutions'] },
  { slug: 'custom-software-vs-off-the-shelf', category: 'Software development', title: 'Custom software or off-the-shelf? A practical comparison', description: 'Compare custom software with off-the-shelf products on cost, fit, speed, ownership and risk, with a short test to help your business choose.', summary: 'A side-by-side comparison, and five questions that usually settle it.', minutes: 6, services: ['software-development'] },
  { slug: 'choosing-your-first-automation', category: 'AI and automation', title: 'How to choose the first process to automate with AI', description: 'Score business processes for AI automation by volume, rules, risk and ease of checking, then run a small pilot before you commit.', summary: 'A simple scoring method for finding a first automation that is useful, safe and easy to measure.', minutes: 5, services: ['ai-automation'] },
  { slug: 'native-vs-cross-platform-apps', category: 'Technology', title: 'Native or cross-platform: which mobile app should you build?', description: 'Native vs cross-platform app development compared on cost, performance, device features and upkeep, plus when a mobile website is the better choice.', summary: 'What each approach is good at, where it hurts, and when you should not build an app at all.', minutes: 5, services: ['mobile-app-development'] },
  { slug: 'core-web-vitals-for-business-owners', category: 'Website development', title: 'Core Web Vitals explained for business owners', description: 'What LCP, INP and CLS measure, the thresholds Google recommends, how to check your own site for free and what usually fixes each one.', summary: 'Three measurements, what they feel like to a visitor, and what to ask your developer to fix.', minutes: 5, services: ['web-development', 'technical-solutions'] },
  { slug: 'how-to-write-a-software-project-brief', category: 'Digital transformation', title: 'How to write a software project brief that gets accurate quotes', description: 'What to include in a website, app or software project brief so suppliers can estimate accurately, with a one-page template you can copy.', summary: 'One page is enough. This is what to put on it, with a template to copy.', minutes: 5, services: ['software-development', 'mobile-app-development'] },
  { slug: 'travel-agency-website-guide', category: 'Industry guide', title: 'What a travel agency website needs to win enquiries', description: 'A guide to planning a travel agency website: how to organise trips, what a package page should contain and how to handle enquiries on web and WhatsApp.', summary: 'How to organise trips, what belongs on a package page and how to answer enquiries quickly.', minutes: 5, services: ['web-development', 'ai-automation'] },
].map((a) => ({ ...a, published: '2027-01-01', updated: '2027-01-01' }))

/**
 * Bylines. Articles are credited to the company until a named author is added. To credit a person, add
 * { type: 'Person', name, role, bio, url } here with their consent and set `author` on the article.
 */
export const authors = {
  company: { type: 'Organization', name: 'Youpeak Tech', bio: 'Published by Youpeak Tech, a Bangalore company that builds websites, software and mobile apps.' },
}
export const authorOf = (article) => authors[article.author ?? 'company']
export const getArticle = (slug) => articles.find((a) => a.slug === slug)
