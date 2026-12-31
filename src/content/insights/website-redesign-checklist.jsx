import { Link } from 'react-router-dom'

export default function Body() {
  return <>
    <p><strong>To redesign a website without losing search rankings, record every existing address, keep the ones that perform, redirect the ones that change with permanent (301) redirects, and carry over the content that earns visits.</strong> Then watch Search Console for the first few weeks.</p>
    <p>Some movement after a redesign is normal. A lasting drop usually has a specific cause, and most of the causes below can be prevented before launch.</p>

    <h2>Before design starts</h2>
    <h3>1. List every address you have</h3>
    <p>Combine your sitemap, a crawl of the site, your analytics and the Pages report in Search Console. No single source is complete. Put the results in a spreadsheet with one row per address.</p>
    <h3>2. Mark the pages that earn their place</h3>
    <p>For each address, note search clicks, enquiries and links from other websites. A quiet page with strong links still matters. These are the pages to protect.</p>
    <h3>3. Decide keep, merge, move or retire</h3>
    <p>Keep addresses unchanged wherever you can. It is the safest option and costs nothing. Merge pages that repeat each other, and retire only what has no traffic, links or purpose.</p>

    <h2>While the new site is being built</h2>
    <h3>4. Write the redirect map</h3>
    <p>Every address that changes needs a permanent redirect to its closest equivalent. Avoid sending everything to the home page: a visitor looking for one service should land on that service. Point each old address straight at the final one, so redirects do not chain.</p>
    <h3>5. Move the substance, not only the topic</h3>
    <p>Redesigns often replace a detailed page with a headline and three icons. If the old page answered questions people search for, the new one has to answer them too.</p>
    <h3>6. Rebuild titles, headings and structured data</h3>
    <p>Each page needs its own title, description, single main heading and canonical address. Check that these exist in the HTML the server sends, not only after scripts have run.</p>
    <h3>7. Block the preview site, and only the preview site</h3>
    <p>Protect the staging version with a password or a noindex rule. Write down where that rule is, because leaving it on at launch is one of the most damaging mistakes on this list.</p>

    <h2>Launch day</h2>
    <ol>
      <li>Remove any noindex rule and check robots.txt on the live domain.</li>
      <li>Test the redirect map with the full list from step 1, not a sample.</li>
      <li>Submit every form and confirm that the message arrives.</li>
      <li>Submit the new sitemap in Search Console.</li>
      <li>Confirm that unknown addresses return a real 404 status.</li>
      <li>Check analytics and conversion events.</li>
    </ol>

    <h2>The first eight weeks</h2>
    <p>Look at the Pages report weekly for new errors, and compare clicks by page with the same period before launch. If one important page drops while the rest hold steady, compare the old and new versions of that page first.</p>
    <p>Leave redirects in place. Google advises keeping them for as long as possible, generally at least a year.</p>

    <h2>When to skip the redesign</h2>
    <p>If the site ranks well and brings enquiries but looks dated, a visual refresh on the existing structure carries much less risk. Our <Link to="/services/technical-solutions">technical solutions</Link> work often starts there.</p>
  </>
}
export const sources = [
  ['Site moves with URL changes', 'Google Search Central', 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes'],
  ['Redirects and Google Search', 'Google Search Central', 'https://developers.google.com/search/docs/crawling-indexing/301-redirects'],
]
