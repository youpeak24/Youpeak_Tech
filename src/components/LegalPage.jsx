import { company } from '../data/company'
import SEO from './SEO'
import PageIntro from './PageIntro'

export default function LegalPage({ path, title, intro, updated, sections }) {
  return <>
    <SEO path={path} />
    <PageIntro path={path} title={title} text={intro} />
    <section className="band !pt-14"><div className="shell"><div className="prose-yp mx-auto max-w-[46rem]">
      <p>Last updated: {updated}</p>
      {sections.map(([heading, body, id]) => <div key={heading} id={id}><h2 className="!mt-10">{heading}</h2>{[body].flat().map((t) => <p key={t} className="mt-4">{t}</p>)}</div>)}
      <h2>Company and contact information</h2>
      <p>{company.legalName}<br />{company.address}<br />Email: <a href={company.emailMailto}>{company.email}</a><br />Phone: <a href={company.phoneTel}>{company.phoneDisplay}</a></p>
      <p>CIN: {company.cin}<br />PAN: {company.pan}<br />TAN: {company.tan}</p>
    </div></div></section>
  </>
}
