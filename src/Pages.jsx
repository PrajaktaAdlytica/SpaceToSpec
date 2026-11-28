import { ArrowUpRight, FileText } from './icons';
import { Accordion, Action, Actions, Art, Chip, Closing, PageHero, PartRows, ProductRail, RecordActions, RouteIcon, SectionHeading, StoryBlock } from './ui';
import { AudienceCards, PricingCards } from './Home';
import { PrintRecord } from './Demo';
import { PrivacyControls } from './Forms';
import { casePath, examplePath, faq, openPath, pages, pilot, resources, scorePath, scoreRows, sources } from './content.mjs';
import { downloadRecord, reviewedSample, simulation } from './records.mjs';

export function DetailPage({ page }) {
  return <><PageHero page={page} dark={page.visual === 'delta'} />
    <div className="chapter paper"><div className="bound story-list">{page.sections.map((row, index) => <StoryBlock key={row[0]} row={row} index={index} />)}</div></div>
    {page.name === 'Platform' && <section className="chapter matcha-chapter"><div className="bound"><SectionHeading name="Product suite" title="Scope the four offers." /><ProductRail /></div></section>}
    {page.faq && <section className="chapter matcha-chapter"><div className="bound faq-grid"><div><SectionHeading title="Planning your evaluation." /><Art kind="intake" /></div><Accordion items={[page.faq]} /></div></section>}
    <Closing primary={pilot} secondary={page.primary?.[1] === '/pilot' ? ['Explore the fictional demo','/demo'] : page.primary} />
  </>;
}

export function SolutionsPage() {
  return <><PageHero page={pages['/solutions']} /><section className="chapter paper" id="workflows"><div className="bound">
    <SectionHeading name="Commercial interiors" title="Choose your workflow." /><AudienceCards />
  </div></section><Closing /></>;
}

export function PricingPage() {
  return <><PageHero page={pages['/pricing']} />
    <section className="chapter paper"><div className="bound"><SectionHeading name="Pricing" title="Start with a scoped evaluation." /><PricingCards /></div></section>
    <section className="chapter matcha-chapter"><div className="bound faq-grid"><div><SectionHeading title="How we scope the evaluation." /><Art kind="intake" /></div><Accordion items={[faq[0], faq[3], faq[4], ['What does catalog publishing cover?', 'Separately scoped publishing and maintenance of authorized manufacturer rules. Agree ownership, update frequency and catalog coverage in discovery.']]} /></div></section>
    <Closing primary={pilot} secondary={['See the evaluation scorecard', scorePath]} />
  </>;
}

export function ResourcesPage() {
  return <><PageHero page={pages['/resources']} />
    <section className="chapter paper"><div className="bound"><SectionHeading title="Research and evaluation documents." />
      <div className="resource-grid">{resources.map(([title, description, href, art, type]) => <article className="resource-card" key={href} data-reveal="up">
        <Art kind={art} /><div><Chip tone="blue">{type}</Chip><h3><RouteIcon href={href} size={22} />{title}</h3><p>{description}</p><a href={href} className="text-link">Open {title.toLowerCase()}<ArrowUpRight size={16} aria-hidden="true" /></a></div>
      </article>)}</div>
    </div></section><Closing primary={['Share walkthrough feedback','/feedback']} secondary={['Open the fictional demo','/demo']} /></>;
}

export function ExamplePage() {
  return <><PageHero page={pages[examplePath]} />
    <section className="chapter paper"><div className="bound story-list">
      <StoryBlock row={['The drawing and the rule.', 'Sheet A-201 Rev B moves the partition inward 200 mm. Keeping six desks leaves 850 mm. The fictional CL-04 rule requires 1,000 mm at this location.', 'clearance', ['See the source in the workbench', casePath+'#sources']]} />
      <StoryBlock index={1} row={['The reviewed finding.', 'The five-desk arrangement restores 1,450 mm. Rule CON-12 removes the shared splice and requires a left and right end fitting. Mira Vale recorded the fictional reviewed example on 24 November 2026.', 'review']} />
    </div></section>
    <section className="chapter matcha-chapter" id="sample-record"><div className="bound">
      <div className="chapter-intro"><SectionHeading name={simulation} title="Download the reviewed comparison record." /><Chip>Reviewed example · STS-DEMO-017</Chip></div>
      <div className="parts-grid"><Art kind="export" /><div className="example-ledger"><PartRows /><p>Confirm site dimensions, availability, clearance and connector orientation before any handoff.</p></div></div>
      <RecordActions download={() => downloadRecord(reviewedSample)} />
    </div></section>
    <PrintRecord data={reviewedSample} /><Closing primary={['Inspect the fictional case',casePath]} secondary={['Share walkthrough feedback','/feedback']} />
  </>;
}

export function ScorecardPage() {
  return <><PageHero page={pages[scorePath]} />
    <section className="chapter paper"><div className="bound story-list">
      <StoryBlock row={['Records and access.', 'Secure permission for 40 representative completed fit-outs, the previous and revised PDFs, existing configurator outputs, final orders and one approved catalog. Freeze the catalog version or document version changes separately.', 'intake']} />
      <StoryBlock index={1} row={['Run the comparison against the same baseline.', 'Agree signed scope, thresholds, order-critical findings and who adjudicates conflicts. Record incumbent outcome and active time before testing the proposed path on equivalent inputs. Use final orders and approved evidence for adjudication.', 'workflow']} />
    </div></section>
    <section className="chapter matcha-chapter"><div className="bound">
      <SectionHeading name="Evaluation worksheet" title="What to record." />
      <div className="table-scroll" tabIndex={0} role="region" aria-label="Evaluation scorecard">
        <table className="score-table"><thead><tr><th scope="col">Metric</th><th scope="col">Measure</th><th scope="col">Baseline</th><th scope="col">Comparison</th><th scope="col">Decision threshold</th></tr></thead>
        <tbody>{scoreRows.map(([name, description]) => <tr key={name}><th scope="row">{name}</th><td>{description}</td><td>Record</td><td>Record</td><td>{name === 'Commercial decision' ? 'Buyer and signer respond' : 'Set in signed scope'}</td></tr>)}</tbody></table>
      </div>
    </div></section>
    <section className="chapter paper"><div className="bound story-list">
      <StoryBlock row={['Review exceptions before proceeding.', 'Hold an affected case for reviewer adjudication if it has an unflagged clearance violation, incorrect accessory, missed catalog exception, mishandled file or premature handoff. Record source, severity, impact and correction.', 'open']} />
      <StoryBlock index={1} row={['Ask the buyer to make the next decision.', 'Move beyond the preview once a budget owner funds the evaluation, a data owner authorizes representative records and a named reviewer accepts the protocol. Capture the signer, renewal owner and next action.', 'review', ['Discuss evaluation scope','/pilot']]} />
    </div></section><Closing />
  </>;
}

export function SourcesPage() {
  return <><PageHero page={pages['/resources/sources']} />
    <section className="chapter paper"><div className="bound">
      <SectionHeading name="Research reviewed 27 November 2026" title="Primary market references."><p>These references describe existing products. The proposed SpaceToSpec evaluation tests accuracy, fit and integration alongside a participating team’s actual workflow.</p></SectionHeading>
      <div className="source-reference-list">{sources.map(([title,description,href]) => <article data-reveal="up" key={href}><FileText size={25} weight="light" aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div><a className="text-link" href={href}>Read source<ArrowUpRight size={15} aria-hidden="true" /></a></article>)}</div>
    </div></section>
    <Closing primary={['View the evaluation scorecard',scorePath]} secondary={['Explore the fictional demo','/demo']} />
  </>;
}

const privacySections = [
  ['Public preview data', 'Case names, drawings, parts and people in the walkthrough are fictional. The demo reads its built-in examples and stores reviewer choices locally for the browser session.'],
  ['Contact and pilot drafts', 'Preview forms collect details appropriate to the inquiry and keep them in session storage on your device. A saved preview draft can be downloaded or cleared from the form. Use fictional values when trying the preview.'],
  ['Optional event tracking', 'If enabled below, the browser keeps a small local list of actions on the site. The list excludes contact details, source and case records, and free-text form content.'],
  ['Evaluation records', 'Authorized project records, catalog rules, permissions, retention and access are agreed separately with your data owner and commercial sponsor. Use the contact page for a privacy inquiry.'],
];

const termsSections = [
  ['Scope of the preview', 'The website presents proposed products, pricing and evaluation methods. The synthetic workbench illustrates a revision review.'],
  ['Review and installation', 'The person responsible for specification confirms real site dimensions, availability and clearance before any purchase or installation decision. Sample files illustrate handoff fields for walkthrough use.'],
  ['Working with a participating organization', 'A paid evaluation requires a separate signed commercial scope, approved records and catalog permission. Confirm licensing and integration with the sponsoring organization during discovery.'],
  ['Use of example records', 'The fictional sample downloads may be used to inspect the proposed workflow. Preserve the simulation label when sharing an example.'],
];

export function LegalPage({ type }) {
  const isPrivacy = type === '/privacy';
  return <><PageHero page={pages[type]} />
    <section className="chapter paper"><div className="bound legal-grid">
      <div className="legal-copy">{(isPrivacy ? privacySections : termsSections).map(([title,description]) => <section key={title}><h2>{title}</h2><p>{description}</p></section>)}
        {isPrivacy && <PrivacyControls />}
      </div><div><Art kind={isPrivacy ? 'privacy' : 'export'} /></div>
    </div></section>
  </>;
}

export function NotFound() {
  return <PageHero page={{name:'Page unavailable',title:'Find the specification workflow.',intro:'Start from the platform overview or open the fictional case.',primary:['Explore the platform','/platform'],secondary:['Open the demo','/demo'],visual:'plan'}} />;
}
