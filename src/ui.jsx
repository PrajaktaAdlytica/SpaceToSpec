import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Armchair, Buildings, CaretDown, CheckCircle, CircleHalf, ClipboardText, Conversation, CurrencyDollar, DrawingSet, Envelope, FileText, Fingerprint, Gauge, GitDiff, GridFour, List, LockKey, MagnifyingGlass, OpenBook, PlayCircle, Printer, Ruler, Scan, ShieldCheck, SquaresFour, X } from './icons';
import { Plan, frameAt } from './atlas';
import { audiences, casePath, demo, pilot, products, resources } from './content.mjs';
import { parts, simulation } from './records.mjs';
import { track } from './storage.mjs';

const photo = {
  office: ['/media/office.webp', 'Oak workstations beside a glass and felt partition in the fictional Alderbank Annex office.'],
  hardware: ['/media/hardware.webp', 'Two brushed-metal connector fittings beside olive felt and oak veneer samples.'],
  studio: ['/media/review.webp', 'Layered architectural drawings, a drafting pencil and olive felt on a limestone worktable.'],
};

export function Photo({ type, priority = false }) {
  const [src, alt] = photo[type];
  return <img className="photo" src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} width="1440" height="960" decoding="async" />;
}

export function Wordmark({ reversed = false }) {
  return <a className="wordmark" href="/" aria-label="SpaceToSpec home">
    <img className="brand-lockup" src={reversed ? '/wordmark-reverse.svg' : '/wordmark.svg'} alt="" width="680" height="108" />
  </a>;
}

const routeIcons = {
  '/': GridFour, '/platform': SquaresFour, '/solutions': Buildings, '/resources': OpenBook,
  '/products/floor-plan-capture': Scan, '/products/furniture-configurator': Armchair,
  '/products/bill-of-materials-comparison': GitDiff, '/products/specification-export': ClipboardText,
  '/solutions/dealerships': Buildings, '/solutions/manufacturers': Armchair, '/solutions/specification-teams': Ruler,
  '/demo': PlayCircle, '/demo/partition-revision': GitDiff, '/demo/incomplete-evidence': MagnifyingGlass,
  '/demo/buyer-account': ClipboardText, '/pilot': ClipboardText, '/pricing': CurrencyDollar,
  '/sign-in': Fingerprint, '/trust': ShieldCheck, '/privacy': LockKey, '/resources/evaluation-scorecard': Gauge,
  '/resources/annotated-example': DrawingSet, '/resources/sources': OpenBook, '/contact': Envelope,
  '/about': Buildings, '/feedback': Conversation, '/terms': FileText,
};

export function RouteIcon({ href, size = 17 }) {
  const Icon = routeIcons[href.split(/[?#]/)[0]] || FileText;
  return <Icon className="route-icon" size={size} aria-hidden="true" />;
}

export function ButtonIcon({ icon: Icon = ArrowUpRight }) {
  return <span className="button-icon" aria-hidden="true"><Icon size={16} /></span>;
}

export function Action({ item, primary = false, light = false, location = 'body', onClick }) {
  if (!item) return null;
  const [label, href] = item;
  return <a className={primary ? `button primary ${light ? 'light' : ''}` : 'button secondary'} href={href}
    onClick={(event) => {
      if (href === '/pilot' || href.startsWith('/pilot?')) track('pilot_cta', location);
      onClick?.(event);
    }}><span>{label}</span><ButtonIcon icon={href === '/demo' ? PlayCircle : href.startsWith('#') ? ArrowDown : ArrowUpRight} /></a>;
}

export function Actions({ primary, secondary, light = false }) {
  if (!primary && !secondary) return null;
  return <div className="actions"><Action item={primary} primary light={light} /><Action item={secondary} light={light} /></div>;
}

const nav = [
  {
    label: 'Platform', path: '/platform', description: 'Follow a revision from plan to specification.',
    links: [['Platform overview', '/platform'], ...products.map(p => [p.name, p.path]), ['Inspect Bill of Materials Comparison', casePath]],
  },
  { label: 'Solutions', path: '/solutions', description: 'Find the workflow for your team.', links: [['Solutions overview', '/solutions'], ...audiences.map(a => [a.name, a.path])] },
  { label: 'Resources', path: '/resources', description: 'Inspect the evidence and the evaluation.', links: [['Resources overview', '/resources'], ['Demo', '/demo'], ...resources.map(r => [r[0], r[2]]), ['Feedback', '/feedback']] },
];

export function Header({ motionOff, setMotionOff }) {
  const [opened, setOpened] = useState('');
  const ref = useRef(null);
  const controller = useRef(null);

  useEffect(() => {
    if (!opened) return;
    function leave(event) {
      if (!ref.current?.contains(event.target)) setOpened('');
    }
    function escape(event) {
      if (event.key !== 'Escape') return;
      setOpened('');
      controller.current?.focus();
    }
    document.addEventListener('pointerdown', leave);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', leave);
      document.removeEventListener('keydown', escape);
    };
  }, [opened]);

  function toggle(event, menu) {
    controller.current = event.currentTarget;
    setOpened((current) => current === menu ? '' : menu);
  }

  return <header className="topbar" ref={ref}>
    <div className="bound topbar-inner">
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(({ label, path, description, links }) => <div className="nav-group" key={label}>
          <button type="button" className="nav-trigger" aria-expanded={opened === label} aria-controls={`menu-${label}`} onClick={event => toggle(event, label)}><RouteIcon href={path} />{label}<CaretDown size={12} aria-hidden="true" /></button>
          <div className="nav-menu" data-lenis-prevent id={`menu-${label}`} hidden={opened !== label}>
            <div className="nav-menu-intro"><RouteIcon href={path} size={27} /><strong>{label}</strong><p>{description}</p><a href={path}>Explore {label.toLowerCase()}<ArrowUpRight size={15} aria-hidden="true" /></a></div>
            <div className="nav-menu-links">{links.slice(1).map(([name, url]) => <a key={url} href={url}><RouteIcon href={url} /><span>{name}</span><ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>
          </div>
        </div>)}
        <a href="/pricing"><RouteIcon href="/pricing" />Pricing</a>
        <a href="/demo"><RouteIcon href="/demo" />Demo</a>
      </nav>
      <div className="nav-actions">
        {<button type="button" className="nav-motion" aria-label="Reduce motion" aria-pressed={motionOff} onClick={() => setMotionOff(!motionOff)} title={motionOff ? 'Enable motion' : 'Reduce motion'}><CircleHalf size={19} aria-hidden="true" /></button>}
        <a href="/sign-in" className="sign-link"><RouteIcon href="/sign-in" />Sign in</a>
        <Action item={pilot} primary location="navigation" />
        <button className="mobile-trigger" type="button" aria-expanded={opened === 'mobile'} aria-controls="mobile-menu" aria-label={opened === 'mobile' ? 'Close menu' : 'Open menu'} onClick={event => toggle(event, 'mobile')}>
          {opened === 'mobile' ? <X size={23} /> : <List size={23} />}
        </button>
      </div>
    </div>
    <nav className="mobile-menu" data-lenis-prevent id="mobile-menu" hidden={opened !== 'mobile'} aria-label="Mobile navigation">
      <div className="mobile-top-links"><Action item={demo} /><Action item={pilot} primary location="navigation" /></div>
      {nav.map(({ label, path, links }) => <details key={label}><summary><RouteIcon href={path} />{label}<CaretDown size={15} aria-hidden="true" /></summary>{links.map(([name,url]) => <a key={url} href={url}><RouteIcon href={url} />{name}</a>)}</details>)}
      <a href="/pricing"><RouteIcon href="/pricing" />Pricing</a><a href="/sign-in"><RouteIcon href="/sign-in" />Sign in</a>
    </nav>
  </header>;
}

const footerGroups = [
  ['Platform', [['Overview', '/platform'], ...products.map(p => [p.name, p.path])]],
  ['Solutions', [['Solutions overview', '/solutions'], ...audiences.map(a => [a.name, a.path]), ['Pricing', '/pricing']]],
  ['Resources', [['Demo', '/demo'], ['Resources', '/resources'], ...resources.map(r => [r[0],r[2]]), ['Feedback', '/feedback']]],
  ['Company', [['About', '/about'], ['Team', '/team/'], ['News', '/news'], ['Contact', '/contact'], ['Trust', '/trust'], ['Sign in', '/sign-in'], ['Privacy', '/privacy'], ['Terms', '/terms']]],
];

export function Footer() {
  return <footer className="footer site-footer" id="site-footer">
    <div className="bound">
      <div className="footer-index" data-reveal="up">
        <div><p className="eyebrow">Commercial furniture specification</p><h2><img src="/logotype-reverse.svg" alt="SpaceToSpec" width="545" height="108" /></h2></div>
        <div className="footer-atlas" aria-hidden="true"><Plan frame={frameAt(3)} view="corridor" description="" /></div>
        <a className="footer-top" href="#page-top"><ArrowUp size={19} aria-hidden="true" /><span>Back to top</span></a>
      </div>
      <div className="footer-main">
        <div className="footer-brand" data-reveal="left">
          <Wordmark reversed /><address className="company-address">Rožmberská 556<br />198 00  Praha<br />CZECHIA</address><p className="company-email" aria-disabled="true">hello@spacetospec.com</p><p>Follow a room revision through to the parts order.</p>
          <div className="footer-shortcuts"><Action item={demo} /><Action item={pilot} primary light /></div>
        </div>
        {footerGroups.map(([group, links]) => <nav aria-label={`Footer ${group}`} key={group} className="footer-group" data-reveal="up"><h2><RouteIcon href={group === 'Company' ? '/about' : `/${group.toLowerCase()}`} />{group}</h2>{links.map(([label,href]) => <a key={href} href={href}><RouteIcon href={href} size={14} /><span>{label}</span></a>)}</nav>)}
      </div>
      <div className="footer-end"><span>© {new Date().getFullYear()} SpaceToSpec</span><span>Evaluation planning stage</span><a href="/privacy#analytics"><ShieldCheck size={15} aria-hidden="true" />Analytics preferences</a></div>
    </div>
  </footer>;
}

export function Chip({ children, tone = 'matcha' }) {
  return <span className={`chip ${tone}`}>{children}</span>;
}

export function SectionHeading({ name, title, children }) {
  return <div className="section-heading">
    {name && <p className="eyebrow">{name}</p>}
    <h2>{title}</h2>
    {children}
  </div>;
}

export function PartRows({ selected, onSelect, mini = false }) {
  return <table className={`part-table ${mini ? 'mini' : ''}`}>
    <thead><tr><th scope="col">Component</th><th scope="col">Rev A</th><th scope="col">Proposed</th><th scope="col">Delta</th></tr></thead>
    <tbody>{parts.map(part => <tr key={part.key} className={selected?.key === part.key ? 'selected' : undefined}>
      <th scope="row">{onSelect ? <button type="button" aria-pressed={selected?.key === part.key} onClick={() => onSelect(part)}>{part.name}<small>{part.id}</small></button> : <>{part.name}{!mini && <small>{part.id}</small>}</>}</th>
      <td>{part.before}</td><td>{part.after}</td><td><Chip tone={part.after > part.before ? 'matcha' : 'pink'}>{part.after > part.before ? '+1' : '−1'}</Chip></td>
    </tr>)}</tbody>
  </table>;
}

export function MiniRecord({ status = 'Reviewed example' }) {
  return <div className="mini-record">
    <div className="mini-record-label"><FileText size={22} aria-hidden="true" /><span>{simulation}</span></div>
    <strong>Alderbank Annex</strong>
    <span>Specification handoff · STS-DEMO-017</span>
    <dl><dt>Drawing</dt><dd>A-201 · Rev B</dd><dt>Catalog</dt><dd>Series L · v1.4</dd><dt>Reviewer</dt><dd>Mira Vale</dd></dl>
    <Chip>{status}</Chip>
  </div>;
}

export function Art({ kind, compact = false, priority = false }) {
  if (!kind) return null;
  if (photo[kind]) return <figure className={`art photo-art art-${kind}`}><Photo type={kind} priority={priority} /></figure>;
  const open = kind === 'open';
  return <figure className={`art art-${kind} ${compact ? 'compact' : ''}`}>
    {(kind === 'plan' || open) && <>
      <figcaption><Scan size={16} aria-hidden="true" />{open ? 'A-104 · Revised drawing' : 'A-201 · Revised plan'}<span>{simulation}</span></figcaption>
      <Plan frame={frameAt(1)} mode="paper" view={open ? 'unknown' : 'corridor'} description={open ? 'Fictional floor plan crop near a column. The clearance dimension is unreadable.' : 'Fictional plan crop showing the 850 millimeter aisle beside the revised partition.'} />
      <div className="art-caption">{open ? <Chip tone="peach">Awaiting authoritative dimension</Chip> : <><Chip tone="blue">Rev B · 20. 11. 2026</Chip><span>850 mm measured at end bay</span></>}</div>
    </>}
    {kind === 'delta' && <>
      <figcaption><ClipboardText size={17} aria-hidden="true" />Order impact<span>{simulation}</span></figcaption>
      <div className="delta-kpi"><b>6 → 5</b><span>Desk modules<br />Rev A to proposed</span></div>
      <PartRows mini />
    </>}
    {kind === 'clearance' && <>
      <figcaption><Ruler size={17} aria-hidden="true" />Aisle check<span>{simulation}</span></figcaption>
      <div className="clearance-line"><strong>850 <small>mm</small></strong><span>Revised with six desks</span></div>
      <div className="clearance-gauge" aria-hidden="true"><i /><b /></div>
      <div className="art-caption"><Chip tone="peach">150 mm short</Chip><span>CL-04 · 1,000 mm minimum</span></div>
    </>}
    {kind === 'export' && <MiniRecord />}
    {kind === 'workflow' && <>
      <figcaption><Scan size={17} aria-hidden="true" />From drawing to handoff<span>{simulation}</span></figcaption>
      <ol className="visual-flow">
        {[['Plan revision', 'A-201 · Rev B'], ['Catalog rule', 'CL-04 · 1,000 mm'], ['Proposed part change', 'End desk · 6 → 5'], ['Specifier review', 'Mira Vale']].map(([heading, note]) => <li key={heading}><strong>{heading}</strong><span>{note}</span></li>)}
      </ol>
    </>}
    {kind === 'workbench' && <>
      <figcaption><Ruler size={17} aria-hidden="true" />Alderbank Annex<span>{simulation}</span></figcaption>
      <div className="visual-workbench"><Plan frame={frameAt(3)} view="corridor" mode="paper" description="Proposed five-desk floor plan with 1,450 millimeters of clearance." /><PartRows mini /></div>
      <div className="art-caption"><Chip tone="blue">Source A-201 · Rev B</Chip><span>Assigned to Mira Vale</span></div>
    </>}
    {kind === 'review' && <>
      <figcaption><CheckCircle size={17} aria-hidden="true" />Reviewer decision<span>{simulation}</span></figcaption>
      <blockquote>“Reviewed the revised aisle measurement and both end fittings. Carry the four proposed line changes into the example record.”</blockquote>
      <div className="art-caption"><Chip>Reviewed example</Chip><span>Mira Vale · Specification lead</span></div>
    </>}
    {kind === 'catalog' && <>
      <figcaption><FileText size={17} aria-hidden="true" />Approved catalog example<span>{simulation}</span></figcaption>
      <div className="record-lines"><div><span>Catalog</span><strong>Lattice Works Series L · v1.4</strong></div><div><span>CL-04</span><strong>1,000 mm minimum aisle</strong></div><div><span>CON-12</span><strong>Distinct end fittings</strong></div></div>
    </>}
    {kind === 'intake' && <>
      <figcaption><ClipboardText size={17} aria-hidden="true" />Evaluation readiness</figcaption>
      <div className="record-lines"><div><span>Scope</span><strong>One manufacturer catalog</strong></div><div><span>Baseline</span><strong>Current review and final order</strong></div><div><span>Access</span><strong>Confirm records and permissions</strong></div><div><span>Fee</span><strong>Quote during discovery</strong></div></div>
    </>}
    {kind === 'pricing' && <>
      <figcaption><FileText size={17} aria-hidden="true" />Commercial scope</figcaption>
      <div className="record-lines"><div><span>Paid evaluation</span><strong>Scoped quote</strong></div><div><span>Annual dealer-group license</span><strong>30 000 CZK hypothesis</strong></div><div><span>Catalog publishing</span><strong>Quoted separately</strong></div></div>
    </>}
    {kind === 'score' && <>
      <figcaption><ClipboardText size={17} aria-hidden="true" />Evaluation protocol</figcaption>
      <div className="delta-kpi"><b>40</b><span>Completed fit-outs<br />Proposed replay cohort</span></div>
      <div className="record-lines"><div><span>Order accuracy</span><strong>Missed and incorrect changes</strong></div><div><span>Review work</span><strong>Active specification time</strong></div><div><span>Source quality</span><strong>Uncertain dimensions flagged</strong></div></div>
    </>}
    {kind === 'privacy' && <>
      <figcaption><LockKey size={17} aria-hidden="true" />Preview information</figcaption>
      <div className="record-lines"><div><span>Case records</span><strong>Fictional</strong></div><div><span>Intake drafts</span><strong>Current browser session</strong></div><div><span>Event tracking</span><strong>Optional, browser-local</strong></div></div>
    </>}
  </figure>;
}

export function PageHero({ page, dark = false, extra }) {
  return <section className={`page-hero ${dark ? 'dark-page' : `tone-${page.tone || 'ivory'}`}`}>
    <div className={`bound page-hero-grid ${page.visual ? '' : 'text-hero'}`}>
      <div><p className="eyebrow">{page.name}</p><h1>{page.title}</h1><p className="page-intro">{page.intro}</p><Actions primary={page.primary} secondary={page.secondary} light={dark} />{extra}</div>
      <Art kind={page.visual} priority />
    </div>
  </section>;
}

export function StoryBlock({ row, index = 0 }) {
  const [title, text, art, action] = row;
  return <section className={`story-block ${index % 2 ? 'reverse' : ''}`} data-reveal={index % 2 ? 'right' : 'left'}>
    <div className="story-block-text"><h2>{title}</h2><p>{text}</p>{action && <Action item={action} />}</div>
    <Art kind={art} />
  </section>;
}

export function Accordion({ items }) {
  return <div className="accordion">{items.map(([question, answer]) => <details key={question}><summary>{question}<CaretDown size={19} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>;
}

export function Closing({ title = 'Have a revision your team already resolved?', text = 'Tell us what changed, which configurator you used and who reviewed the final order. We’ll use that context to discuss the scope of a paid comparison.', primary = pilot, secondary = ['Contact SpaceToSpec', '/contact'], tone = 'dark' }) {
  const matcha = tone === 'matcha';
  return <section className={matcha ? 'closing closing-matcha' : 'closing'}><div className="bound closing-inner">
    <div><h2>{title}</h2><p>{text}</p><Actions primary={primary} secondary={secondary} light={!matcha} /></div>
    <div className="closing-plan" aria-hidden="true"><Plan frame={frameAt(3)} view="corridor" mode={matcha ? 'paper' : 'dark'} description="Fictional proposed plan." /></div>
  </div></section>;
}

export function ProductRail() {
  const list = useRef(null);
  const [position, setPosition] = useState({ first: true, last: false, progress: 0 });
  function update() {
    const rail = list.current;
    const travel = rail.scrollWidth - rail.clientWidth;
    const progress = travel > 0 ? rail.scrollLeft / travel : 1;
    setPosition({ first: rail.scrollLeft <= 3, last: rail.scrollLeft >= travel - 3, progress });
  }
  useEffect(() => {
    const observer = new ResizeObserver(update);
    observer.observe(list.current);
    return () => observer.disconnect();
  }, []);
  function move(direction) {
    const rail = list.current;
    const card = rail.querySelector('article');
    const step = card.offsetWidth + Number.parseFloat(getComputedStyle(rail).columnGap);
    const behavior = document.querySelector('[data-motion="off"]') ? 'instant' : 'smooth';
    rail.scrollBy({ left: step * direction, behavior });
  }
  return <>
    <div className="product-rail" ref={list} data-lenis-prevent-horizontal onScroll={update} role="region" tabIndex={0} aria-label="Four product offers">
      {products.map((p) => <article key={p.path} className={`product-offer panel-${p.tone}`}>
        {p.visual === 'delta' && <Chip>First paid evaluation</Chip>}
        <h3><a href={p.path}><RouteIcon href={p.path} size={22} />{p.name}</a></h3><p>{p.offer}</p><Art kind={p.visual} compact />
        <a className="text-link" href={p.path}>Explore {p.name}<ArrowUpRight size={15} aria-hidden="true" /></a>
      </article>)}
    </div>
    <div className="rail-controls"><button aria-label="Previous product" type="button" onClick={() => move(-1)} disabled={position.first}><ArrowLeft size={18} /></button><span className="rail-meter" aria-hidden="true" style={{ '--rail-progress': position.progress }} /><button aria-label="Next product" type="button" onClick={() => move(1)} disabled={position.last}><ArrowRight size={18} /></button></div>
  </>;
}

export function RecordActions({ download, onPrint = () => window.print() }) {
  return <div className="actions">
    <button type="button" className="button primary" onClick={download}>Download example record<ButtonIcon icon={ArrowDown} /></button>
    <button type="button" className="button secondary" onClick={onPrint}>Print / save PDF<ButtonIcon icon={Printer} /></button>
  </div>;
}
