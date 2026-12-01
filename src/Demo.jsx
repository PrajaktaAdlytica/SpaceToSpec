import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle, ClipboardText, FileText, PlusCircle, WarningCircle } from './icons';
import { Plan, frameAt } from './atlas';
import { Art, Actions, ButtonIcon, Chip, Closing, PageHero, PartRows, RecordActions, SectionHeading } from './ui';
import { cases, downloadRecord, exportRecord, organization, parts, simulation } from './records.mjs';
import { casePath, openPath, pilot, pages } from './content.mjs';
import { clearSession, readSession, saveSession, track } from './storage.mjs';

export function CaseTiles() {
  return <div className="case-tiles">{Object.values(cases).map((record) => <article className="case-tile" key={record.id}>
    <Art kind={record === cases.partition ? 'plan' : 'open'} />
    <div className="case-tile-content"><Chip tone={record === cases.partition ? 'blue' : 'peach'}>{record === cases.partition ? 'Ready to inspect' : 'Open evidence'}</Chip>
      <h3><FileText size={22} aria-hidden="true" />{record.title}</h3><p>{record.description}</p>
      <a href={record.route} className="text-link">Open {record.subtitle.toLowerCase()}<ArrowUpRight size={16} aria-hidden="true" /></a>
    </div>
  </article>)}</div>;
}

export function DemoIndex() {
  return <><PageHero page={pages['/demo']} dark /><section className="chapter paper"><div className="bound">
    <SectionHeading name={simulation} title="Choose a fictional case." />
    <CaseTiles />
    <div className="account-link-panel" data-reveal="up"><ClipboardText size={30} weight="light" aria-hidden="true" /><div><h3>Simulated buyer account</h3><p>See who owns catalog permission, the baseline and the next commercial action.</p></div><a className="text-link" href="/demo/buyer-account">Open the simulated account<ArrowUpRight size={16} aria-hidden="true" /></a></div>
  </div></section><Closing primary={pilot} secondary={['Read the evaluation protocol', '/resources/evaluation-scorecard']} /></>;
}

function ReviewPanel({ record, review, onRecord, onReset }) {
  const isOpen = record === cases.incomplete;
  const [acknowledged, setAcknowledged] = useState(false);
  const [reason, setReason] = useState(isOpen ? 'Obtain a scaled drawing or confirmed site dimension.' : 'Confirm dimensions, availability and clearance with the assigned specifier.');
  const status = review?.kind === 'reviewed' ? 'Reviewed in this demo session.' : review?.kind === 'follow-up' ? 'Follow-up recorded in this demo session.' : review?.kind === 'open' ? 'Left open in this demo session.' : isOpen ? 'Awaiting authoritative dimension' : 'Awaiting reviewer decision';

  return <div className="review-panel" id="review">
    <div className="review-heading"><div><p className="eyebrow">Reviewer decision</p><h2>{record.reviewer}</h2><p>{record.role}</p></div><Chip tone={review?.kind === 'reviewed' ? 'matcha' : 'peach'}>{status}</Chip></div>
    <div className="review-details">
      <div><strong>Evidence gap</strong><p>{review?.kind === 'reviewed' ? 'No unresolved evidence gap recorded in the reviewed example.' : record.gap}</p></div>
      <div><strong>Decision history</strong><p aria-live="polite">{review ? `${status} ${new Intl.DateTimeFormat('cs-CZ', {dateStyle:'medium'}).format(new Date(review.date))}` : 'No decision recorded for this example.'}</p>{review?.note && <p>{review.note}</p>}</div>
    </div>
    {!isOpen && <label className="decision-check"><input type="checkbox" checked={acknowledged} onChange={(event) => setAcknowledged(event.target.checked)} />I inspected the fictional drawing, catalog rule and installation constraint for this comparison.</label>}
    <label className="decision-reason">Follow-up reason<select value={reason} onChange={(event) => setReason(event.target.value)}>
      {[
        isOpen ? 'Obtain a scaled drawing or confirmed site dimension.' : 'Confirm dimensions, availability and clearance with the assigned specifier.',
        'Ask the catalog manager to confirm the application of the rule.',
        'Review the relevant source with the specification lead.',
      ].map(note => <option key={note}>{note}</option>)}
    </select></label>
    <div className="actions">
      {!isOpen && <button className="button primary" type="button" disabled={!acknowledged || review?.kind === 'reviewed'} onClick={() => onRecord('reviewed', 'Reviewed the drawing, catalog rule and installation constraint for the four proposed line changes.')}>Record reviewed change<ButtonIcon icon={CheckCircle} /></button>}
      <button className={`button ${isOpen ? 'primary' : 'secondary'}`} type="button" onClick={() => onRecord(isOpen ? 'follow-up' : 'open', reason)}>{isOpen ? 'Record follow-up' : 'Leave open'}<ButtonIcon icon={PlusCircle} /></button>
      {review && <button className="text-link" type="button" onClick={() => { onReset(); setAcknowledged(false); }}>Reset demo</button>}
    </div>
    <p className="preview-note">{simulation} · Specifiers confirm dimensions, availability and clearance before purchase or installation.</p>
  </div>;
}

export function PrintRecord({ data }) {
  return <div className="record-print">
    <p><strong>{data.label}</strong></p><h1>{data.title} · {data.status}</h1><p>{data.id} · {data.organization}</p>
    <p>Prepared {new Intl.DateTimeFormat('cs-CZ', {dateStyle:'long'}).format(new Date(data.preparedAt))} · {data.reviewer}, {data.reviewerRole}</p>
    <h2>Source references</h2><ul>{data.sources.map(source => <li key={source.id}>{source.id} · {source.title} · {source.version} · {source.date}</li>)}</ul>
    <h2>Finding</h2><p>{data.finding}</p><p>Unresolved evidence: {data.unresolvedGap || 'None recorded in this example'}</p>
    <h2>Component changes</h2>{data.parts.length ? <PartRows /> : <p>Affected quantities pending review.</p>}
    <h2>Decision and next step</h2><p>{data.review?.note || data.quantityStatus}</p><p>{data.nextStep}</p>
    <h2>Installation note</h2><p>{data.installation}</p>
  </div>;
}

export function CaseWorkbench({ record }) {
  const isOpen = record === cases.incomplete;
  const storageKey = `spacetospec-review-${record.id}`;
  const [review, setReview] = useState(() => readSession(storageKey));
  const [plan, setPlan] = useState(isOpen ? 'revised' : 'overlay');
  const [source, setSource] = useState(record.sources[1]);
  const [selected, setSelected] = useState(parts[0]);
  const [exportNote, setExportNote] = useState('');
  const stage = plan === 'previous' ? 0 : plan === 'proposed' ? 3 : 1;
  const labels = isOpen ? [['previous', 'Previous plan'], ['revised', 'Revised crop']] : [['previous', 'Previous plan'], ['revised', 'Revised plan'], ['overlay', 'Overlay plans'], ['proposed', 'Proposed kit']];
  const download = exportRecord(record, review);

  useEffect(() => { track('demo_start', 'walkthrough'); }, []);

  function selectPlan(key) {
    setPlan(key);
    openSource(record.sources[key === 'previous' ? 0 : 1]);
  }

  function openSource(item) {
    setSource(item);
    track('reviewer_interaction', 'source_opened');
  }

  function recordDecision(kind, note) {
    const entry = { kind, note, date: new Date().toISOString() };
    setReview(entry);
    saveSession(storageKey, entry);
    setExportNote('');
    track('reviewer_interaction', kind === 'reviewed' ? 'review_recorded' : kind === 'follow-up' ? 'follow_up_recorded' : 'case_left_open');
  }

  return <div className="case-page">
    <div className="case-top"><div className="bound">
      <div className="breadcrumbs"><a href="/demo">Demo</a><span aria-hidden="true">/</span><span>{record.title}</span></div>
      <Chip tone="blue">{simulation}</Chip>
      <div className="case-title"><div><h1>{record.title}</h1><p>{record.subtitle} · {record.id}</p></div><div className="case-owner"><span>Assigned reviewer</span><strong>{record.reviewer}</strong><span>{record.role}</span></div></div>
      <div className="case-meta"><span>{record.sources[0].version} · {record.sources[0].date}</span><span>{record.sources[1].version} · {record.sources[1].date}</span><Chip tone={review?.kind === 'reviewed' ? 'matcha' : 'peach'}>{review?.kind === 'reviewed' ? 'Reviewed in demo' : isOpen ? 'Awaiting authoritative dimension' : 'Open for review'}</Chip></div>
    </div></div>
    <section className="case-body bound">
      <div className="case-columns">
        <div className="case-plan-and-parts">
          <div className="case-plan-panel">
            <div className="case-panel-header"><strong>Drawing comparison · {record.sheet}</strong><span>{simulation}</span></div>
            <div className="case-tabs" role="group" aria-label="Plan version">
              {labels.map(([key, label]) => <button type="button" key={key} aria-pressed={plan === key} onClick={() => selectPlan(key)}>{label}</button>)}
            </div>
            <Plan frame={{ ...frameAt(stage), compare: plan === 'overlay' }} view={isOpen ? 'unknown' : 'responsive'} description={isOpen ? 'Fictional Merevale Studio plan. Revised crop lacks an authoritative clearance dimension.' : `Alderbank Annex ${labels.find(([key]) => key === plan)?.[1]} with ${stage === 0 ? '1,050' : stage === 3 ? '1,450' : '850'} millimeter clearance.`} selected={selected.key} />
            <div className="case-plan-foot"><span>{plan === 'previous' ? record.sources[0].id : record.sources[1].id}</span><strong>{isOpen ? 'Width pending confirmation' : stage === 0 ? '1,050 mm baseline' : stage === 3 ? '1,450 mm proposed' : '850 mm revised · 1,000 mm minimum'}</strong></div>
          </div>
          <div className="case-card">
            <div className="case-card-heading"><h2>Affected order lines</h2><Chip tone={isOpen ? 'peach' : 'blue'}>{isOpen ? 'Pending review' : 'Four changes'}</Chip></div>
            {isOpen ? <div className="notice"><WarningCircle size={22} aria-hidden="true" /><p>Clearance cannot be confirmed from this drawing. Affected quantities are pending review.</p></div> : <PartRows selected={selected} onSelect={(part) => { setSelected(part); setPlan('proposed'); openSource(record.sources[2]); }} />}
          </div>
        </div>
        <div className="case-card source-card" id="sources">
          <div className="case-card-heading"><h2>Sources</h2><FileText size={22} weight="light" aria-hidden="true" /></div>
          <div className="source-list" role="group" aria-label="Inspect source">
            {record.sources.map(item => <button type="button" key={item.id} aria-pressed={source.id === item.id} onClick={() => openSource(item)}><strong>{item.kind}</strong><span>{item.version} · {item.date}</span></button>)}
          </div>
          <div className="source-detail" aria-live="polite">
            <span className="eyebrow">{source.id}</span><h3>{source.title}</h3><p>{source.evidence}</p>
            {source.kind.includes('drawing') && <Plan frame={frameAt(source.kind === 'Previous drawing' ? 0 : 1)} view={isOpen ? 'unknown' : 'detail'} mode="paper" description={source.evidence} />}
            <span className="source-detail-demo">{simulation}</span>
          </div>
          <div className="evidence-chain"><h3>AI-supported suggestion</h3><p>{record.finding}</p>
            <h3>{isOpen ? 'Pending evidence' : `Rule behind ${selected.name.toLowerCase()}`}</h3><p>{isOpen ? record.gap : `${selected.rule} · ${selected.reason}`}</p>
          </div>
        </div>
      </div>
      <ReviewPanel record={record} review={review} onRecord={recordDecision} onReset={() => { clearSession(storageKey); setReview(null); setExportNote(''); selectPlan(isOpen ? 'revised' : 'overlay'); setSelected(parts[0]); }} />
      <section className="case-export" id="example-export">
        <div><p className="eyebrow">Handoff</p><h2>{download.status}</h2><p>Download the current source set, quantities and review status.</p><p aria-live="polite">{exportNote}</p></div>
        <RecordActions download={() => { downloadRecord(download); setExportNote('Example record downloaded.'); track('reviewer_interaction', 'export_downloaded'); }} />
      </section>
      <div className="case-next"><a href={isOpen ? casePath : openPath} className="text-link">{isOpen ? 'Inspect the partition case' : 'Inspect the incomplete case'}<ArrowUpRight size={17} aria-hidden="true" /></a><Actions primary={['Discuss a paid evaluation', '/pilot?entry=walkthrough']} /></div>
    </section>
    <PrintRecord data={download} />
  </div>;
}

const accountFields = [
  ['Buyer', 'Mira Vale · Head of specification'], ['Catalog manager', 'Tessa Kerr · Catalog and specification manager'], ['Install-handoff reviewer', 'Oren Pike · Project specifier'], ['Integration owner', 'Awaiting assignment'],
  ['Catalog permission', 'Pending sponsor authorization'], ['Records', 'Fictional fixture only'], ['Baseline', 'CET and manual revision-to-order review'], ['Proposed scope', 'One catalog · Bill of Materials Comparison'],
  ['Pilot fee', 'To quote'], ['Signer', 'To confirm'], ['Renewal owner', 'To confirm'], ['Next action', 'Confirm sponsor and catalog permission'],
];

function QualificationPanel() {
  const draft = readSession('spacetospec-pilot-form');
  const key = 'spacetospec-local-qualification';
  const [confirmed, setConfirmed] = useState(false);
  const [qualified, setQualified] = useState(() => Boolean(draft && readSession(key)?.draftDate === draft.receivedAt));
  const ready = draft?.fields?.permission === 'Authorized' && draft.fields.plans === 'Available' && draft.fields.orders === 'Available'
    && draft.fields.role && draft.fields.sponsor && draft.fields.reviewer;
  function qualify() {
    if (!confirmed || !ready || qualified) return;
    if (saveSession(key, { draftDate: draft.receivedAt })) {
      setQualified(true);
      track('pilot_request_qualified', 'operator_confirmed');
    }
  }
  return <div className="account-qualification"><p className="eyebrow">Local intake rehearsal</p><h3>Confirm commercial readiness.</h3>
    <p>{qualified ? 'The pilot draft in this session was marked qualified in the simulation.' : 'A qualified request has a confirmed buyer, scope, commercial next step and permission to use the catalog and records.'}</p>
    {!ready && <p>A pilot draft with authorized catalog data and available records is needed to rehearse qualification.</p>}
    {ready && !qualified && <label className="decision-check"><input type="checkbox" checked={confirmed} onChange={event => setConfirmed(event.target.checked)} />The buyer role, scope and next commercial action were confirmed for this rehearsal.</label>}
    {ready && !qualified && <button className="button primary" type="button" disabled={!confirmed} onClick={qualify}>Record simulated qualification<ButtonIcon icon={CheckCircle} /></button>}
    <a href="/pilot#pilot-form" className="text-link">Open the pilot intake</a>
  </div>;
}

export function BuyerAccount() {
  return <><PageHero page={{name: 'Simulated buyer account', title: organization, intro: 'Fictional evaluation account for a one-catalog Bill of Materials Comparison. Sponsor authorization and commercial ownership are pending.', primary: ['Open the case workbench', casePath], secondary: ['View both cases', '/demo'], visual: 'intake', tone: 'matcha'}} extra={<Chip tone="blue">{simulation}</Chip>} />
    <section className="chapter paper"><div className="bound">
      <SectionHeading title="Evaluation record." />
      <div className="account-grid"><dl className="account-fields">{accountFields.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      <div className="account-activity"><h3>Activity</h3><p><CheckCircle size={19} aria-hidden="true" />Named reviewer added · 21. 11. 2026</p><p><CheckCircle size={19} aria-hidden="true" />Evaluation scope drafted · 23. 11. 2026</p><Chip tone="peach">Pending sponsor authorization</Chip><QualificationPanel /></div></div>
    </div></section>
    <section className="chapter matcha-chapter"><div className="bound"><SectionHeading name={simulation} title="Case queue." /><CaseTiles /></div></section>
  </>;
}
