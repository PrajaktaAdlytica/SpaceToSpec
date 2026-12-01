import { useRef, useState } from 'react';
import { ArrowDown, CheckCircle, LockKey, X } from './icons';
import { Art, Action, ButtonIcon, PageHero, SectionHeading } from './ui';
import { demo, pages, requiredRecords } from './content.mjs';
import { analyticsEnabled, clearSession, readSession, saveSession, setAnalytics } from './storage.mjs';
import { downloadJson } from './records.mjs';

const followUp = ['Yes, you may follow up', 'No further follow-up'];
const role = ['Head of specification', 'Furniture specifier', 'Interior design team', 'Catalog manager', 'Budget owner', 'Other'];
const audience = new URLSearchParams(location.search).get('audience');
const topic = new URLSearchParams(location.search).get('topic');

const contactFields = [
  { name: 'name', label: 'Name', autocomplete: 'name' },
  { name: 'email', label: 'Work email', type: 'email', autocomplete: 'email' },
  { name: 'organization', label: 'Organization', autocomplete: 'organization' },
];

const forms = {
  pilot: {
    title: 'Evaluation intake', id: 'pilot-form', submit: 'Save pilot request', state: 'Pilot request saved for this session.',
    fields: [...contactFields,
      { name: 'role', label: 'Your role', options: role },
      { name: 'type', label: 'Organization type', options: ['Dealership','Manufacturer','Specification or interiors team','Other'], initial: audience === 'dealership' ? 'Dealership' : audience === 'manufacturer' ? 'Manufacturer' : null },
      { name: 'baseline', label: 'Current configurator or manual baseline', hint: 'For example, CET and a manual review.' },
      { name: 'catalog', label: 'Manufacturer catalog' },
      { name: 'permission', label: 'Catalog permission status', options: ['Authorized','Pending','Unknown'] },
      { name: 'interest', label: 'Pilot interest', options: ['Evaluate Bill of Materials Comparison','Explore a manufacturer-sponsored pilot','Discuss future evaluation'] },
      { name: 'sponsor', label: 'Budget owner or sponsor' },
      { name: 'plans', label: 'Previous and revised plans', options: ['Available','Need to confirm access','Unavailable'] },
      { name: 'orders', label: 'Final order or reconciled baseline', options: ['Available','Need to confirm access','Unavailable'] },
      { name: 'reviewer', label: 'Proposed reviewer or role' },
      { name: 'note', label: 'Workflow note', type: 'textarea', wide:true, optional: true, hint: 'Describe the decision. Keep project documents out of this form.' },
      { name: 'followUp', label: 'Follow-up preference', options: followUp, wide:true },
    ],
  },
  waitlist: {
    title: 'Join the pilot waitlist', id: 'waitlist-form', submit: 'Save waitlist interest', state: 'Waitlist interest saved for this session.',
    fields: [contactFields[1], contactFields[2], { name: 'role', label: 'Your role', options: role }, { name: 'interest', label:'Pilot interest', options: ['Dealer evaluation','Manufacturer-sponsored evaluation','Specification workflow'] }, { name:'followUp', label:'Follow-up preference', options:followUp, wide:true }],
  },
  contact: {
    title: 'Contact inquiry', id: 'contact-form', submit: 'Save inquiry', state: 'Inquiry saved for this session.',
    fields: [...contactFields,
      { name:'topic', label:'Inquiry topic', options:['General inquiry','Evaluation','Manufacturer partnership','Workspace access'], initial: topic === 'workspace' ? 'Workspace access' : null },
      { name:'message', label:'Message', type:'textarea', wide:true, hint:'Keep project files and confidential information out of this form.' },
      { name:'followUp', label:'Follow-up preference', options:followUp, wide:true },
    ],
  },
  feedback: {
    title: 'Walkthrough feedback', id: 'feedback-form', submit: 'Save walkthrough feedback', state: 'Walkthrough feedback saved for this session.',
    fields: [
      { name:'rating', label:'How clear was the walkthrough?', options:['Very clear','Mostly clear','Somewhat unclear','Unclear'] },
      { name:'evidence', label:'Which evidence helped most?', options:['Plan versions','Catalog rule','Parts delta','Reviewer decision','Open evidence case'] },
      { name:'missing', label:'What would you check or add?', type:'textarea', wide:true, hint:'Describe the evidence without sharing project or customer details.' },
      { ...contactFields[1], optional:true }, { ...contactFields[2], optional:true },
      { name:'followUp', label:'Follow-up preference', options:followUp, wide:true },
    ],
  },
};

function Field({ field, id }) {
  const props = { id, name: field.name, required: !field.optional, 'aria-describedby': field.hint && `${id}-hint`, defaultValue: field.initial || '' };
  return <div className={`field ${field.wide ? 'wide' : ''}`}>
    <label htmlFor={id}>{field.label}{field.optional && <span>Optional</span>}</label>
    {field.options ? <select {...props}><option value="">Choose an option</option>{field.options.map(option => <option key={option}>{option}</option>)}</select>
      : field.type === 'textarea' ? <textarea {...props} rows={4} maxLength={1200} />
      : <input {...props} type={field.type || 'text'} autoComplete={field.autocomplete || 'off'} maxLength={160} />}
    {field.hint && <small id={`${id}-hint`}>{field.hint}</small>}
  </div>;
}

export function IntakeForm({ type }) {
  const config = forms[type];
  const key = `spacetospec-${type}-form`;
  const [saved, setSaved] = useState(() => readSession(key));
  const [errors, setErrors] = useState([]);
  const result = useRef(null);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const missing = config.fields.filter(field => {
      const input = form.elements.namedItem(field.name);
      return !input.validity.valid || (!field.optional && !input.value.trim());
    });
    if (missing.length) {
      setErrors(missing.map(field => `${field.label} needs a valid value.`));
      form.elements.namedItem(missing[0].name).focus();
      return;
    }
    const data = Object.fromEntries(Array.from(new FormData(form).entries(), ([name,value]) => [name, value.trim()]));
    const next = { type, status:'Local preview draft', receivedAt:new Date().toISOString(), fields:data };
    if (!saveSession(key, next)) {
      setErrors(['Your browser could not save this draft. Check your storage settings and try again.']);
      return;
    }
    setErrors([]);
    setSaved(next);
    requestAnimationFrame(() => result.current?.focus({ preventScroll: true }));
  }

  return <div className="intake-form" id={config.id}>
    <p className="eyebrow">Preview intake</p><h2>{config.title}</h2>
    <p className="form-disclosure">Save a draft for this browser session. Form details stay on this device.</p>
    {saved ? <div className="form-success" tabIndex={-1} ref={result} role="status"><CheckCircle size={29} aria-hidden="true" /><h3>{config.state}</h3><p>You can download the draft or clear it from this tab. A submission to the SpaceToSpec team will be available when live intake is connected.</p><div className="actions">
      <button className="button primary" type="button" onClick={() => downloadJson(saved, `spacetospec-${type}-draft.json`)}>Download draft<ButtonIcon icon={ArrowDown} /></button>
      <button className="button secondary" type="button" onClick={() => { clearSession(key); setSaved(null); }}>Clear draft<ButtonIcon icon={X} /></button>
    </div></div> : <form noValidate onSubmit={submit}>
      {errors.length > 0 && <div className="validation" role="alert"><strong>Check the required details.</strong><ul>{errors.map(error => <li key={error}>{error}</li>)}</ul></div>}
      <div className="fields">{config.fields.map(field => <Field key={field.name} field={field} id={`${type}-${field.name}`} />)}</div>
      <div className="form-actions"><button className="button primary" type="submit">{config.submit}<ButtonIcon icon={CheckCircle} /></button><a className="text-link" href="/privacy">Privacy and data use</a></div>
    </form>}
  </div>;
}

export function FormPage({ type }) {
  const path = type === 'pilot' ? '/pilot' : type === 'contact' ? '/contact' : '/feedback';
  return <>
    <PageHero page={pages[path]} />
    <section className="chapter paper"><div className="bound form-grid">
      <IntakeForm type={type} />
      <aside className="form-aside" data-reveal="right">
        {type === 'pilot' ? <><Art kind="intake" /><h3>Prepare for a one-catalog evaluation.</h3><ul className="check-list">{requiredRecords.map(item => <li key={item}><CheckCircle size={17} aria-hidden="true" />{item}</li>)}</ul><Action item={['Read the evaluation scorecard', '/resources/evaluation-scorecard']} /></>
          : type === 'contact' ? <><Art kind="studio" /><h3>SpaceToSpec in Czechia</h3><address>Rožmberská 556<br />198 00  Praha<br />CZECHIA</address><p aria-disabled="true">hello@spacetospec.com</p><h3>Scoping an evaluation?</h3><p>Include the catalog, baseline, budget owner and reviewer in the pilot intake.</p><Action item={['Request a paid pilot','/pilot']} /></>
          : <><Art kind="review" /><h3>Start from the evidence.</h3><p>The fictional reviewer note links each proposed change to its source and rule.</p><Action item={['Open the annotated example','/resources/annotated-example']} /></>}
      </aside>
    </div></section>
    {type === 'pilot' && <section className="chapter matcha-chapter"><div className="bound form-grid waitlist-grid">
      <div><SectionHeading title="Still identifying a budget owner?"><p>Share one short expression of interest while you confirm ownership, evidence and catalog permission.</p></SectionHeading><Art kind="catalog" /></div>
      <IntakeForm type="waitlist" />
    </div></section>}
  </>;
}

export function SignIn() {
  return <section className="sign-page chapter"><div className="bound sign-grid">
    <div className="sign-copy"><span className="eyebrow">Invited workspace</span><h1>{pages['/sign-in'].title}</h1><p>{pages['/sign-in'].intro}</p><Art kind="plan" /></div>
    <div className="sign-shell">
      <LockKey size={32} weight="light" aria-hidden="true" /><h2>Workspace sign-in is in preview.</h2>
      <p>Private workspaces will use an invitation sent to your work email. To discuss access for your team, create a workspace inquiry.</p>
      <label htmlFor="preview-email">Work email</label><input id="preview-email" type="email" placeholder="you@company.com" disabled />
      <Action item={['Request workspace access','/contact?topic=workspace']} primary /><Action item={demo} />
      <a className="text-link" href="/privacy">Privacy and data use</a>
    </div>
  </div></section>;
}

export function PrivacyControls() {
  const [enabled, setEnabled] = useState(analyticsEnabled);
  const [status, setStatus] = useState('');
  function update(value) {
    if (setAnalytics(value)) {
      setEnabled(value);
      setStatus(value ? 'Optional event tracking enabled on this device.' : 'Optional event tracking disabled and local events cleared.');
    } else setStatus('Unable to change the preference in this browser.');
  }
  return <section className="privacy-controls" id="analytics">
    <p className="eyebrow">Optional analytics</p><h2>Analytics preference</h2>
    <p>Preview events stay in this browser and never contain contact information, case records or form text.</p>
    <div className="actions"><button className="button primary" type="button" onClick={() => update(true)} aria-pressed={enabled}>Allow local analytics<ButtonIcon icon={CheckCircle} /></button><button className="button secondary" type="button" onClick={() => update(false)} aria-pressed={!enabled}>Keep analytics off<ButtonIcon icon={LockKey} /></button></div>
    <p role="status">{status || (enabled ? 'Local analytics are on.' : 'Local analytics are off.')}</p>
  </section>;
}
