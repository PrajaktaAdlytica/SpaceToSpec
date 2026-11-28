import { useState } from 'react';
import { ArrowDown, ArrowUpRight, CheckCircle, FileText } from './icons';
import { Plan, frameAt } from './atlas';
import { Art, Accordion, Action, Actions, ButtonIcon, Chip, Closing, PartRows, Photo, ProductRail, RouteIcon, SectionHeading } from './ui';
import { audiences, casePath, demo, examplePath, faq, openPath, pilot, pricing, requiredRecords, scorePath } from './content.mjs';
import { parts, simulation } from './records.mjs';

export function PricingCards() {
  return <div className="pricing-cards">{pricing.map((item, index) => <article className={`pricing-card pricing-card-${index}`} key={item.name} data-reveal={index === 0 ? 'left' : index === 2 ? 'right' : 'up'}>
    <FileText size={25} weight="light" aria-hidden="true" /><h3>{item.name}</h3><strong>{item.price}</strong><p>{item.note}</p>
  </article>)}</div>;
}

export function AudienceCards() {
  return <div className="audience-cards">{audiences.map((entry) => <article className="audience-card" key={entry.path} data-reveal="up">
    <Art kind={entry.visual} /><div><h3><RouteIcon href={entry.path} size={22} />{entry.name}</h3><p>{entry.offer}</p><a href={entry.path} className="text-link">{entry.action}<ArrowUpRight size={15} aria-hidden="true" /></a></div>
  </article>)}</div>;
}

export function HomePrelude({ startReveal }) {
  return <>
    <section className="chapter buyer-problem paper"><div className="bound story-block reverse">
      <div className="story-block-text" data-reveal="right"><p className="eyebrow">The buyer problem</p><h2>A partition can move after the furniture is specified.</h2>
        <p>A contract furniture proposal can contain dozens of related desks, screens, connectors and accessories. When a dimension changes late, a layout can still look workable while an approved clearance rule calls for a different configuration. The specifier needs to know which parts to revisit, which source supports the change and what still needs a site check.</p>
      </div>
      <figure className="problem-image" data-reveal="left"><Photo type="office" /><figcaption><span>{simulation}</span><strong>850 mm</strong><span>Aisle with original furniture kit</span></figcaption></figure>
    </div></section>
    <section className="chapter workflow-chapter"><div className="bound story-block">
      <div className="story-block-text" data-reveal="left"><p className="eyebrow">The proposed workflow</p><h2>Connect the drawing, the rule and the changed line item.</h2>
        <p>A vision model reads room outlines, dimensions and fixed obstacles from a plan and flags uncertain measurements. Manufacturer-approved catalog rules check furniture compatibility and clearance for the proposed configuration. A specifier checks the evidence, confirms dimensions, availability and clearance, and records the decision for handoff.</p></div>
      <div data-reveal="right"><Art kind="workflow" /></div>
    </div></section>
    <section className="chapter suite-chapter matcha-chapter" id="products"><div className="suite-frame"><div className="bound">
      <div className="chapter-intro" data-reveal="up"><SectionHeading name="Product suite" title="From floor plan to specification." /><Action item={['Explore the platform', '/platform']} /></div><ProductRail />
    </div></div></section>
    <section className="evidence-lead"><div className="bound evidence-lead-grid">
      <div data-reveal="left"><p className="eyebrow">Alderbank Annex · {simulation}</p><h2>The desks still fit on paper. The clearance rule changes the order.</h2>
      <p>In a fictional fit-out, a partition moves inward by 200 mm. The proposed desk arrangement leaves 850 mm where the approved catalog rule requires 1,000 mm. Removing the end desk clears the aisle and changes how the remaining screen run terminates.</p>
      <div className="actions"><a className="button primary light" href="#sequence" onClick={startReveal}>Start the cinematic reveal<ButtonIcon icon={ArrowDown} /></a><Action item={['Inspect the fictional case', casePath]} /></div></div>
      <div className="lead-art" data-reveal="right"><Art kind="clearance" /></div>
    </div></section>
  </>;
}

function InteractiveDelta() {
  const [selected, setSelected] = useState(parts[0]);
  return <section className="chapter delta-chapter" id="parts"><div className="bound">
    <div data-reveal="left"><SectionHeading name="Bill of Materials Comparison" title="See what the order needs."><p>Select a changed component to see the revised drawing, the catalog rule and the evidence behind the suggestion.</p></SectionHeading></div>
    <div className="parts-grid">
      <div className="parts-map"><div className="parts-map-label"><span>PROPOSED · SHEET A-201</span><span>{simulation}</span></div><Plan frame={frameAt(3)} view="corridor" mode="paper" selected={selected.key} description={`Proposed five-desk layout and 1,450 millimeter aisle. Selected: ${selected.name}.`} /></div>
      <div className="home-ledger"><PartRows selected={selected} onSelect={setSelected} /><div className="ledger-source" aria-live="polite"><span><FileText size={17} aria-hidden="true" /> Series L v1.4 · {selected.rule}</span><p>{selected.reason}</p></div></div>
    </div>
    <Action item={['Inspect the fictional case', casePath]} primary />
  </div></section>;
}

export function HomeAfter() {
  return <>
    <InteractiveDelta />
    <section className="chapter review-chapter paper" id="workbench"><div className="bound review-home-grid">
      <div data-reveal="left"><SectionHeading name="Staff review" title="The specifier owns the decision." />
      <p>The Bill of Materials Comparison workbench shows both plan revisions, proposed quantities, source references, assigned reviewer and decision history. The reviewer can accept the supported example or leave it open. A second fictional project holds the change for confirmation when its source drawing cannot support a clearance decision.</p>
      <div className="review-points"><a href={casePath + '#sources'}><FileText size={19} aria-hidden="true" />Inspect source</a><a href={casePath + '#review'}><CheckCircle size={19} aria-hidden="true" />Record review</a><a href={examplePath + '#sample-record'}><ArrowDown size={19} aria-hidden="true" />Download example</a></div>
      <Actions primary={['Open the workbench', casePath]} secondary={['View the sample export', examplePath]} /></div>
      <div data-reveal="right" className="workbench-home-visual"><a href={casePath} className="workbench-screenshot-link" aria-label="Open the Alderbank Annex workbench"><picture><source media="(max-width:570px)" srcSet="/media/workbench-mobile.webp" /><img className="workbench-screenshot" src="/media/workbench-desktop.webp" width="1200" height="685" loading="lazy" alt="SpaceToSpec workbench with a floor plan comparison, source evidence and four affected order lines." /></picture></a><a className="text-link" href={openPath}>Inspect the open evidence case <ArrowUpRight size={14} aria-hidden="true" /></a></div>
    </div></section>
    <section className="chapter use-cases"><div className="bound">
      <div className="chapter-intro" data-reveal="up"><SectionHeading name="Use cases" title="Where the revision reaches the order." /><Action item={['Explore solutions','/solutions']} /></div><AudienceCards />
    </div></section>
    <section className="chapter pilot-chapter" id="pilot"><div className="bound story-block">
      <div className="story-block-text" data-reveal="left"><p className="eyebrow">Pilot and prerequisites</p><h2>Bring one catalog and a past revision.</h2>
      <p>The first paid evaluation focuses on Bill of Materials Comparison. Agree a baseline with your specification lead, then compare a previous and revised plan, approved catalog rules and the final order. The pilot protocol calls for replaying 40 completed fit-outs once representative records are authorized. Scope, fees, ownership and success criteria are agreed with the buyer.</p>
      <Actions primary={pilot} secondary={['See the evaluation scorecard', scorePath]} /></div>
      <div className="pilot-requirements" data-reveal="right"><div className="pilot-requirements-top"><FileText size={25} aria-hidden="true" /><span>Evaluation readiness</span></div><h3>Prepare for discovery.</h3>
      <ul className="check-list">{requiredRecords.map(record => <li key={record}><CheckCircle size={18} aria-hidden="true" />{record}</li>)}</ul><div className="pilot-requirements-foot"><b>One catalog</b><span>40 completed fit-outs · Proposed replay cohort</span></div></div>
    </div></section>
    <section className="chapter pricing-chapter paper"><div className="bound">
      <div className="chapter-intro" data-reveal="up"><SectionHeading name="Pricing" title="Start with a scoped evaluation." /><Action item={['Explore pricing and scope','/pricing']} /></div><PricingCards />
    </div></section>
    <section className="chapter feedback-chapter"><div className="bound story-block reverse">
      <div className="story-block-text" data-reveal="right"><p className="eyebrow">Evidence and feedback</p><h2>What should a revision review catch?</h2>
        <p>Explore the annotated example, then tell us which part changes your team already catches and where follow-up happens. In discovery we compare the suggestion, its evidence and the reviewed order against your current workflow.</p>
        <Actions primary={['Review the annotated example', examplePath]} secondary={['Share walkthrough feedback','/feedback']} />
      </div><div data-reveal="left"><Art kind="review" /></div>
    </div></section>
    <section className="chapter trust-chapter paper"><div className="bound story-block">
      <div className="story-block-text" data-reveal="left"><p className="eyebrow">About and trust</p><h2>Built around the work of specification.</h2>
        <p>SpaceToSpec is exploring how furniture specifiers and commercial interiors teams can carry a room revision into a traceable parts review. Evaluation uses records and catalog rules the participating organization authorizes. The specifier confirms dimensions, availability and clearance before any purchase or installation decision.</p>
        <Actions primary={['About SpaceToSpec','/about']} secondary={['Read the review and data policy','/trust']} />
      </div><div data-reveal="right"><Art kind="studio" /></div>
    </div></section>
    <section className="chapter faq-chapter"><div className="bound faq-grid"><div data-reveal="left"><SectionHeading name="FAQ" title="Frequently asked questions." /><Art kind="catalog" /></div><Accordion items={faq} /></div></section>
    <Closing tone="matcha" />
  </>;
}
