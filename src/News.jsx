import { ArrowUpRight } from './icons';
import { Art, PageHero, Actions } from './ui';
import { pages, pilot, demo } from './content.mjs';

const articlePath = '/news/redqueen-fund-investment';

export function FundingAnnouncement() {
  return <aside className="funding-announcement" aria-label="Company funding announcement">
    <a href={articlePath}><span>13. 2. 2026</span><strong>SpaceToSpec announces US$525,000 from RedQueen Fund</strong><span>Read announcement <ArrowUpRight size={16} /></span></a>
  </aside>;
}

export function NewsPage({ article }) {
  return <><PageHero page={pages[article ? articlePath : '/news']} />
    <section className="chapter paper"><div className="bound news-layout">
      {article ? <article className="news-article">
        <p className="eyebrow">Company announcement · <time dateTime="2026-02-13">13. 2. 2026</time></p>
        <h2>Funding for commercial furniture specification.</h2>
        <p>Praha, Czechia — SpaceToSpec announces US$525,000 in funding from RedQueen Fund, dated 13 February 2026.</p>
        <p>SpaceToSpec helps commercial furniture manufacturers and dealers trace how a revised room plan changes a furniture specification. The workflow connects floor plan dimensions, manufacturer compatibility rules and the components required for a reviewed order.</p>
        <h3>From a revised plan to a reviewed parts list.</h3>
        <p>The suite comprises Floor Plan Capture, Furniture Configurator, Bill of Materials Comparison and Specification Export. Bill of Materials Comparison is the initial paid evaluation module. It shows proposed additions, removals and quantity changes beside their drawing and catalog evidence.</p>
        <p>The public walkthrough uses fictional office records. Visitors can inspect a partition revision, review the changed desk and connector quantities, and export an example decision. A second case stays open where an authoritative dimension is missing. Specifiers confirm dimensions, availability and clearance before purchase or installation.</p>
        <h3>About SpaceToSpec</h3>
        <p>Based in Czechia, SpaceToSpec develops a review workflow for commercial furniture specification teams, contract dealers and manufacturers.</p>
        <address>Rožmberská 556<br />198 00  Praha<br />CZECHIA</address>
        <p aria-disabled="true">hello@spacetospec.com</p>
        <h3>Investor</h3>
        <p><a href="https://redqueenfund.com">RedQueen Fund</a></p>
        <Actions primary={demo} secondary={pilot} />
      </article> : <article className="news-article"><p className="eyebrow">13. 2. 2026 · Funding</p><h2>SpaceToSpec announces US$525,000 from RedQueen Fund.</h2><p>Read the company announcement and explore the commercial furniture specification workflow.</p><a className="text-link" href={articlePath}>Read announcement <ArrowUpRight size={17} /></a></article>}
      <div><Art kind="hardware" /></div>
    </div></section></>;
}
