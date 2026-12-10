import { HomeTeam, TeamPage } from './Team';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { mountReveals } from './reveals';
import { MotionHome } from './MotionHome';
import { Header, Footer } from './ui';
import { BuyerAccount, CaseWorkbench, DemoIndex } from './Demo';
import { FormPage, SignIn } from './Forms';
import { DetailPage, ExamplePage, LegalPage, NotFound, PricingPage, ResourcesPage, ScorecardPage, SolutionsPage, SourcesPage } from './Pages';
import { audiences, casePath, examplePath, openPath, pages, products, scorePath } from './content.mjs';
import { cases } from './records.mjs';
import { track } from './storage.mjs';
import { FundingAnnouncement, NewsPage } from './News';
import './styles.css';
import './site.css';
import './refinement.css';

const path = location.pathname.replace(/\/+$/, '') || '/';
const home = path === '/';
const product = products.find(item => item.path === path);
const audience = audiences.find(item => item.path === path);
const details = product || audience || pages[path];
const caseRecord = path === casePath ? cases.partition : path === openPath ? cases.incomplete : null;

function currentPage(motionOff) {
  if (path === '/news' || path === '/news/redqueen-fund-investment') return <NewsPage article={path !== '/news'} />;
  if (home) return <><MotionHome motionOff={motionOff} /><HomeTeam /></>;
  if (path === '/team') return <TeamPage />;
  if (caseRecord) return <CaseWorkbench record={caseRecord} />;
  if (path === '/demo') return <DemoIndex />;
  if (path === '/demo/buyer-account') return <BuyerAccount />;
  if (path === '/solutions') return <SolutionsPage />;
  if (path === '/pricing') return <PricingPage />;
  if (path === '/resources') return <ResourcesPage />;
  if (path === examplePath) return <ExamplePage />;
  if (path === scorePath) return <ScorecardPage />;
  if (path === '/resources/sources') return <SourcesPage />;
  if (path === '/contact' || path === '/pilot' || path === '/feedback') return <FormPage type={path.slice(1)} />;
  if (path === '/sign-in') return <SignIn />;
  if (path === '/privacy' || path === '/terms') return <LegalPage type={path} />;
  if (details?.sections) return <DetailPage page={details} />;
  return <NotFound />;
}

export function App() {
  const [motionOff, setMotionOff] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setMotionOff(preference.matches);
    preference.addEventListener('change', change);
    return () => preference.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    const title = caseRecord?.title || details?.name || (path === '/demo/buyer-account' ? 'Simulated buyer account' : 'Commercial furniture specification');
    document.title = `SpaceToSpec — ${title}`;
    const description = caseRecord?.description || details?.intro;
    if (description) document.querySelector('meta[name=description]')?.setAttribute('content', description);
    if (product) track('offer_view', path.split('/').at(-1));
    if (location.hash.length > 1 && !(home && location.hash === '#hero-story' && !motionOff && matchMedia('(min-height: 620px)').matches)) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }, []);

  const site = useRef(null);
  useLayoutEffect(() => {
    if (motionOff) return;
    const context = mountReveals(site.current);
    return () => context.revert();
  }, [motionOff]);

  return <div className="site" id="page-top" ref={site} data-motion={motionOff ? 'off' : 'on'}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header motionOff={motionOff} setMotionOff={setMotionOff} />
    <main id="main-content" tabIndex={-1}><FundingAnnouncement />{currentPage(motionOff)}</main>
    <Footer />
  </div>;
}
