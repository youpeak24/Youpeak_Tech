# Youpeak Tech website

The company website at https://www.youpeaktech.com. React 19 and Vite, prerendered to static HTML, with two serverless functions for the enquiry form and the chat assistant.

- [Run it](#run-it)
- [Where things are](#where-things-are)
- [Common changes](#common-changes)
- [3D and animation](#3d-and-animation)
- [SEO](#seo)
- [Enquiry form, chat and analytics](#enquiry-form-chat-and-analytics)
- [Deploy to Vercel](#deploy-to-vercel)
- [Testing checklist](#testing-checklist)

## Run it

Needs Node.js 22 or later.

```bash
npm install
npm run dev       # development server, including the functions in api/
npm run lint
npm run build     # static site in dist/, with SEO checks
```

To use the form and chat locally, copy `.env.example` to `.env` and fill in the keys.

`npm run preview` serves `dist/` without the functions, and it returns the home page for addresses without a trailing slash (open `/about/`, not `/about`). Use a Vercel preview deployment to check final behaviour.

## Where things are

| Path | Contents |
| --- | --- |
| `src/data/` | All business content: company details, services, projects, case studies, industries, FAQs, articles |
| `src/content/insights/` | Article bodies, one file per article |
| `src/routes.jsx` | Route table. Pages are split into separate downloads |
| `src/pages/`, `src/components/` | Pages and shared components. `components/home/` is only used on the home page |
| `src/three/` | 3D scenes, loaded on demand |
| `src/lib/` | Analytics, device checks, scroll progress, page preloading |
| `src/seo/seo.js` | Titles, descriptions, structured data, sitemap and `llms.txt` |
| `src/shared/contact.js` | Form rules used by both the browser and the server |
| `src/index.css`, `tailwind.config.js` | Design tokens and shared styles |
| `api/` | Serverless functions. Files starting with `_` are helpers, not endpoints |
| `scripts/` | Prerendering and image generation |

The site is prerendered and then hydrated, so the first browser render must match the server. Read the query string, screen size, time or storage in an effect, not during render.

## Common changes

**Company details, hours or address:** `src/data/company.js`.

**Add a project:** put a 1200 x 675 JPG in `public/projects/`, run `npm run images`, and add the entry to `src/data/projectsData.js`. For a case study page, add the same slug to `src/data/caseStudies.js`.

**Add an article:** add its details to `src/data/articles.js` and its text to `src/content/insights/<slug>.jsx`. The page, sitemap entry and structured data follow from that. Update `updated` when you revise an article.

**Credit a person as author:** add them to `authors` in `src/data/articles.js` and set `author` on the article.

**Change a service:** short text is in `src/data/services.js`; page content is in `src/data/serviceDetails.js`.

**Add another page:** add it to `src/routes.jsx` and `src/seo/seo.js`, and render `<SEO path="/your-path" />` in the page.

**Rename or remove a page:** add a permanent redirect to `vercel.json`.

The chat assistant reads the same data files, so it stays in step with the site.

## 3D and animation

Every scene has a still image in `public/3d/` that is part of the page. The live version replaces it when it is near the screen, the device supports it and the visitor has moved, touched or scrolled. Larger screens also start it by themselves after five seconds. It pauses off screen.

Visitors who ask for reduced motion or data saving, or whose device has no hardware WebGL, keep the still image.

After changing anything in `src/three/`, run `npm run posters` (or `npm run posters -- globe`). This needs Google Chrome.

- **Framer Motion**: page transitions and menus. Import `m` from `framer-motion/m`; `motion` components are blocked to keep the download small.
- **GSAP ScrollTrigger**: the process and introduction sections, through `useScrollProgress`.
- **Swiper**: the project carousel.

## SEO

`npm run build` writes one HTML file per page with its own title, description, canonical address, social tags and structured data, plus `sitemap.xml`, `llms.txt` and `404.html`.

The build fails on duplicate or over-long titles and descriptions, a missing or repeated `<h1>`, images without `alt`, invalid structured data, and broken internal links, images or anchors.

To change the domain, update `SITE.url` in `src/seo/seo.js` and the `Sitemap:` line in `public/robots.txt`.

Do not add ratings, reviews, client results or statistics unless they are real and can be shown.

## Enquiry form, chat and analytics

**Enquiry form:** `api/contact.js` validates the enquiry and emails it through Resend, with the visitor's address as Reply-To. A hidden field and a basic rate limit reduce spam. Links such as `/contact?service=web-development` preselect a service.

Resend setup:

1. Create an account and API key at https://resend.com. The default sender only delivers to the email address of that account.
2. For production, verify `youpeaktech.com` at https://resend.com/domains using the DNS records it shows. DNS is on Cloudflare; leave the existing Email Routing MX records in place.
3. Set `CONTACT_FROM_EMAIL` to `Youpeak Tech Website <website@youpeaktech.com>`.

If an enquiry does not arrive, search the Vercel function logs for `[contact]`.

**Chat:** `api/chat.js` uses Groq and answers from `api/_chatKnowledge.js`.

**Analytics:** set `VITE_GA_MEASUREMENT_ID` to turn on Google Analytics 4. Visitors are asked first, and nothing loads until they accept. Events: `generate_lead` for a sent enquiry, plus clicks on phone, email, WhatsApp and the main buttons. Text typed into forms is never sent.

## Deploy to Vercel

1. Push this folder to GitHub and import the repository in Vercel. If the project already exists there, push to its connected repository.
2. Keep the detected settings: build command `npm run build`, output directory `dist`.
3. Add the environment variables for Production and Preview.
4. Push a branch first and go through the checklist on its preview address.
5. Merge to the production branch.
6. Submit `https://www.youpeaktech.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

To undo a release, open the previous deployment in Vercel and choose Instant Rollback.

| Variable | Needed | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For the form | Sends enquiry emails |
| `CONTACT_FROM_EMAIL` | For production | Sender on your verified domain |
| `CONTACT_TO_EMAIL` | No | Recipients, separated by commas. Default `info@youpeaktech.com` |
| `GROQ_API_KEY` | For the chat | AI answers |
| `GROQ_MODEL` | No | Overrides the chat model |
| `VITE_GA_MEASUREMENT_ID` | No | Google Analytics 4 ID. Needs a new build |

`vercel.json` holds redirects, security headers and caching. There is deliberately no catch-all rewrite, so unknown addresses return a real 404.

## Testing checklist

Before each release:

- [ ] `npm run lint` and `npm run build` pass
- [ ] Home, one service, one case study, one article and Contact look right at 390, 820, 1024 and 1440 px
- [ ] No errors in the browser console
- [ ] Services menu and phone menu open, close with Escape, and close after following a link
- [ ] The whole page can be used with the keyboard, and focus is always visible
- [ ] With reduced motion on, all content is visible and nothing moves by itself
- [ ] An empty enquiry shows field messages; a real one arrives, and replying goes to the visitor
- [ ] The chat answers a question about services
- [ ] Lighthouse on a phone profile: performance 90 or more, accessibility and SEO 100

After going live:

- [ ] `/sitemap.xml`, `/robots.txt` and `/llms.txt` open
- [ ] `/portfolio`, `/why-us`, `/blog` and `/previous-projects` redirect to the right page
- [ ] An unknown address returns the 404 page with status 404
- [ ] Structured data passes https://search.google.com/test/rich-results
- [ ] A shared link shows the right title and image in WhatsApp and LinkedIn
- [ ] If analytics is on: declining loads nothing, and accepting records a page view
- [ ] Search Console shows no new errors after a week
