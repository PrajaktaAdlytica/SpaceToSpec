import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowUp, ArrowUpRight, FileText, WarningCircle } from './icons';
import { HomeAfter, HomePrelude } from './Home';
import { Actions, ButtonIcon } from './ui';
import { casePath, demo, pilot } from './content.mjs';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plan, frameAt } from './atlas';

gsap.registerPlugin(ScrollTrigger);

const headerHeight = () => document.querySelector('.topbar').offsetHeight;

const steps = [
  { key: 'original', tab: 'Original plan', revision: 'Rev A · 18. 11. 2026', title: 'Start with six desks.', detail: 'In the original plan, the end desk leaves a 1,050 mm aisle. The six-desk configuration clears the project rule.', value: '1,050', stat: 'Original aisle clearance', interval: 0.08 },
  { key: 'revision', tab: 'Partition move', revision: 'Rev B · 20. 11. 2026', title: 'The partition moves in.', detail: 'The revised drawing moves the partition 200 mm inward. The six desks still fit in the room. The aisle shrinks to 850 mm.', value: '850', stat: 'Revised aisle clearance', interval: 0.35 },
  { key: 'rule', tab: 'Clearance rule', revision: 'Catalog v1.4 · CL-04', title: 'The aisle is too narrow.', detail: 'The project’s approved catalog rule requires 1,000 mm here. The retained layout falls 150 mm short.', value: '150', stat: 'Below the required clearance', interval: 0.59 },
  { key: 'parts', tab: 'Parts change', revision: 'Proposed configuration', title: 'Change the kit.', detail: 'Removing the end desk restores the aisle to 1,450 mm. The shared splice comes out, and two new end fittings enter the parts list.', value: '1,450', stat: 'Proposed aisle clearance', interval: 0.91 },
];

export function MotionHome({ motionOff }) {
  const root = useRef(null);
  const hero = useRef(null);
  const heroScroll = useRef(null);
  const story = useRef(null);
  const stagePanel = useRef(null);
  const paintAtlas = useRef(null);
  const paintHero = useRef(null);
  const heroFrame = useRef(frameAt(1));
  const storyFill = useRef(null);
  const frame = useRef(frameAt(0));
  const currentStage = useRef(0);
  const movingScroll = useRef(null);
  const animationTrigger = useRef(null);
  const [stage, setStage] = useState(0);

  function showStage(index, playhead = frameAt(index)) {
    const didChange = currentStage.current !== index;
    currentStage.current = index;
    frame.current = { ...playhead, phase: index };
    paintAtlas.current?.(frame.current);
    storyFill.current?.style.setProperty('--progress', String(playhead.position ?? index / 3));
    if (didChange) setStage(index);
  }

  useLayoutEffect(() => {
    if (motionOff) {
      showStage(currentStage.current);
      heroFrame.current = frameAt(1);
      paintHero.current?.(heroFrame.current);
      return;
    }

    const mm = gsap.matchMedia(root.current);
    mm.add('(min-height: 620px)', () => {
      const section = hero.current;
      const cinema = section.querySelector('.hero-cinema');
      const easeCamera = gsap.parseEase('power1.inOut');
      const segment = (position, start, duration) => gsap.utils.clamp(0, 1, (position - start) / duration);
      const draw = (position) => {
        const revision = easeCamera(segment(position, 0.12, 0.23));
        heroFrame.current = {
          zoom: 0.77 * easeCamera(segment(position, 0.025, 0.48)),
          revision,
          rule: segment(position, 0.35, 0.17),
          proposed: 0,
          phase: revision >= 0.995 ? 1 : 0,
        };
        paintHero.current?.(heroFrame.current);
      };
      draw(0);
      const sequence = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate() { draw(this.progress()); },
        scrollTrigger: {
          trigger: section,
          start: () => `top top+=${headerHeight()}`,
          end: () => `bottom top+=${headerHeight() + cinema.offsetHeight}`,
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: ({ progress }) => section.toggleAttribute('data-reveal-complete', progress >= 0.985),
        },
      });
      sequence
        .fromTo('.hero-meter-fill', { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0)
        .fromTo('.hero-scan', { xPercent: -100 }, { xPercent: 100, duration: 0.43 }, 0)
        .to('.hero-plan', { y: () => cinema.offsetHeight * -0.13, duration: 0.49 }, 0.36)
        .to('.hero-plan-wrap', { opacity: 0.59, duration: 0.39 }, 0.44)
        .fromTo('.source-preview', { x: 24, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.18 }, 0.23)
        .fromTo('.hero-intro', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.20 }, 0.37)
        .fromTo('.title-line > span', { yPercent: 106 }, { yPercent: 0, duration: 0.27, stagger: 0.085, ease: 'power2.out' }, 0.43)
        .fromTo('.hero-brief', { x: 18, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.19 }, 0.64)
        .fromTo('.hero-actions', { y: 15, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.15 }, 0.76)
        .fromTo('.hero-tail', { y: 8, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.10 }, 0.85);
      heroScroll.current = sequence.scrollTrigger;

      const initialReveal = location.hash === '#hero-story' && requestAnimationFrame(() => {
        window.scrollTo({ top: heroScroll.current.end, behavior: 'instant' });
        ScrollTrigger.update();
      });
      return () => {
        if (initialReveal) cancelAnimationFrame(initialReveal);
        section.removeAttribute('data-reveal-complete');
        heroScroll.current = null;
        heroFrame.current = frameAt(1);
        paintHero.current?.(heroFrame.current);
      };
    });

    mm.add('(min-width: 960px) and (min-height: 680px) and (pointer: fine)', () => {
      const lenis = new Lenis({ autoRaf: false, lerp: 0.095 });
      const tick = (time) => lenis.raf(time * 1000);
      const sync = () => ScrollTrigger.update();
      lenis.on('scroll', sync);
      gsap.ticker.add(tick);
      movingScroll.current = lenis;

      const suite = root.current.querySelector('.suite-chapter');
      const rail = suite.querySelector('.product-rail');
      const distance = () => rail.scrollWidth - rail.clientWidth;
      ScrollTrigger.create({
        trigger: suite,
        start: () => `top top+=${headerHeight()}`,
        end: () => `bottom top+=${headerHeight() + suite.querySelector('.suite-frame').offsetHeight}`,
        onUpdate: ({ progress }) => { rail.scrollLeft = distance() * progress; },
      });

      const progress = { ...frameAt(0), position: 0 };
      const sequence = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: () => {
          const { position } = progress;
          const index = position < 0.26 ? 0 : position < 0.51 ? 1 : position < 0.73 ? 2 : 3;
          showStage(index, progress);
        },
        scrollTrigger: {
          trigger: story.current,
          start: () => `top top+=${headerHeight()}`,
          end: () => `+=${Math.round(window.innerHeight * 1.9)}`,
          pin: true,
          scrub: 0.28,
          invalidateOnRefresh: true,
        },
      });
      sequence.to(progress, { position: 1, duration: 1 }, 0)
        .to(progress, { revision: 1, duration: 0.14, ease: 'power1.inOut' }, 0.18)
        .to(progress, { zoom: 0.78, duration: 0.19, ease: 'power1.inOut' }, 0.41)
        .to(progress, { rule: 1, duration: 0.13 }, 0.49)
        .to(progress, { zoom: 0.55, duration: 0.17, ease: 'power1.inOut' }, 0.76)
        .to(progress, { proposed: 1, duration: 0.19, ease: 'power1.inOut' }, 0.64);

      animationTrigger.current = sequence.scrollTrigger;
      let alive = true;
      document.fonts.ready.then(() => {
        if (alive) ScrollTrigger.refresh();
      });
      return () => {
        alive = false;
        animationTrigger.current = null;
        movingScroll.current = null;
        gsap.ticker.remove(tick);
        lenis.off('scroll', sync);
        lenis.destroy();
        showStage(currentStage.current);
      };
    });
    return () => mm.revert();
  }, [motionOff]);

  useLayoutEffect(() => {
    if (motionOff || !stagePanel.current) return;
    const animation = gsap.fromTo(stagePanel.current,
      { y: 12, opacity: 0.35, clipPath: 'inset(8% 0 0 0)' },
      { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 0.4, ease: 'power2.out', clearProps: 'transform,opacity,clipPath' });
    return () => animation.revert();
  }, [stage, motionOff]);

  function goToStage(index, fromOutside = false) {
    if (fromOutside) document.getElementById('sequence-title').focus({ preventScroll: true });
    const trigger = animationTrigger.current;
    if (trigger) {
      const target = trigger.start + (trigger.end - trigger.start) * steps[index].interval;
      movingScroll.current?.scrollTo(target, { duration: fromOutside ? 1.15 : 0.64, lock: false });
      return;
    }
    showStage(index);
    if (fromOutside) story.current.scrollIntoView({ behavior: motionOff ? 'instant' : 'smooth' });
  }

  function navigate(event, id) {
    event.preventDefault();
    const destination = document.getElementById(id);
    const reveal = id === 'hero-story' ? heroScroll.current : null;
    if (reveal) {
      if (reveal.progress >= 0.985) {
        if (movingScroll.current) movingScroll.current.scrollTo(reveal.start, { duration: 0.85 });
        else window.scrollTo({ top: reveal.start, behavior: 'smooth' });
        return;
      }
      const focusTitle = () => {
        reveal.update();
        destination.querySelector('h1').focus({ preventScroll: true });
      };
      if (movingScroll.current) {
        movingScroll.current.scrollTo(reveal.end, { duration: 0.95, onComplete: focusTitle });
      } else {
        window.scrollTo({ top: reveal.end, behavior: 'instant' });
        focusTitle();
      }
      return;
    }
    const heading = destination.querySelector('h1, h2');
    heading?.focus({ preventScroll: true });
    if (movingScroll.current) movingScroll.current.scrollTo(destination, { duration: 1.05 });
    else destination.scrollIntoView({ behavior: motionOff ? 'instant' : 'smooth' });
  }

  const step = steps[stage];

  return (
    <div className="home" ref={root}>
        <section className="hero" ref={hero} aria-labelledby="hero-title">
          <div className="hero-cinema"><div className="bound hero-frame">
            <div className="hero-meta">
              <span>Commercial furniture specification</span>
              <a className="demo-mark" href={casePath}><span /> DEMO · SIMULATED DATA</a>
            </div>
            <div className="hero-plate">
              <div className="hero-plan-wrap">
                <div className="hero-scan" aria-hidden="true" />
                <div className="plate-title"><span>ALDERBANK ANNEX</span><span>LEVEL 02 / A-201</span></div>
                <Plan frame={heroFrame.current} frameRef={heroFrame} apiRef={paintHero} view="hero" className="hero-plan" description="Fictional Alderbank Annex office plan comparing the original partition with its revised position. The revised aisle is 850 millimeters wide with six desks." />
                <div className="plate-legend">
                  <span><i className="key previous" /> Previous partition</span>
                  <span><i className="key revised" /> Revised partition</span>
                </div>
              </div>
              <div className="source-preview">
                <div className="source-top"><FileText size={18} aria-hidden="true" /><span>Drawing evidence</span></div>
                <div className="source-thumb">
                  <Plan frame={frameAt(1)} view="detail" mode="paper" description="Detail from fictional revised drawing A-201." />
                </div>
                <div className="source-bottom"><strong>Sheet A-201</strong><span>Rev B · 20. 11. 2026</span></div>
              </div>
            </div>
            <div className="hero-intro" id="hero-story">
              <h1 id="hero-title" tabIndex={-1}>
                <span className="title-line"><span>See how a revised room plan</span></span>{' '}
                <span className="title-line"><span>changes the furniture parts order.</span></span>
              </h1>
              <div className="hero-brief">
                <p>SpaceToSpec brings floor plan revisions, manufacturer catalog rules and proposed part changes into one review. See which desks, screens and connectors a specifier should check before the revised order is prepared.</p>
              </div>
              <div className="hero-actions"><Actions primary={demo} secondary={pilot} light /></div>
            </div>
            <div className="hero-tail"><a href={casePath}>Partition revision · One desk removed · Two connector types added</a><a href="#sequence" onClick={(event) => { event.preventDefault(); goToStage(0, true); }}>Follow the revision <ArrowDownRight size={17} aria-hidden="true" /></a></div>
            <div className="hero-continuation">
              <span>Partition revision · Sheet A-201</span>
              <a className="hero-continue" href="#hero-story" onClick={(event) => navigate(event, 'hero-story')}><span className="hero-animated-label">Scroll to reveal <ButtonIcon icon={ArrowDown} /></span><span className="hero-static-label">Read the overview <ButtonIcon icon={ArrowDown} /></span><span className="hero-replay-label">Replay reveal <ButtonIcon icon={ArrowUp} /></span></a>
              <a href={casePath}>Open case <ArrowUpRight size={15} aria-hidden="true" /></a>
              <div className="hero-meter" aria-hidden="true"><div className="hero-meter-fill" /></div>
            </div>
          </div></div>
        </section>

        <HomePrelude startReveal={(event) => { event.preventDefault(); goToStage(0, true); }} />
        <section className="study" id="sequence" ref={story} aria-labelledby="sequence-title">
          <div className="bound study-inner">
            <div className="study-header">
              <div><span className="eyebrow">Alderbank Annex · revision sequence</span><h2 id="sequence-title" tabIndex={-1}>Follow the change.</h2></div>
              <div className="progress" ref={storyFill}><span>0{stage + 1} / 04</span><div aria-hidden="true" /></div>
            </div>
            <div className="study-grid">
              <div className="story-plan">
                <div className="story-plan-label"><span>LEVEL 02 · OPEN OFFICE</span><span>DEMO · SIMULATED DATA</span></div>
                <Plan frame={frame.current} frameRef={frame} apiRef={paintAtlas} view="responsive" description={`Alderbank Annex plan. ${step.tab}. ${step.detail}`} />
                <div className="story-legend"><span><i className="key previous" /> Previous</span><span><i className="key revised" /> Revised</span><span className="story-rule">CL-04 · 1,000 mm minimum</span></div>
              </div>
              <div className={`stage-card tone-${step.key}`}>
                <div className="stage-source"><FileText size={18} aria-hidden="true" /> {step.revision}</div>
                <div className="stage-copy" ref={stagePanel} key={step.key}>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  <div className="stage-stat"><span>{step.value} <small>mm</small></span><span>{step.stat}</span></div>
                  {stage === 2 && <div className="stage-status"><WarningCircle size={17} weight="bold" aria-hidden="true" /> Below project minimum</div>}
                  {stage === 3 && <a className="text-link" href="#parts" onClick={(event) => navigate(event, 'parts')}>Inspect the four changes <ArrowUpRight size={15} aria-hidden="true" /></a>}
                </div>
              </div>
            </div>
            <div className="chapters" role="group" aria-label="Jump to a stage">
              {steps.map((item, index) => (
                <button key={item.key} type="button" className={index === stage ? 'active' : ''} aria-pressed={index === stage} onClick={() => goToStage(index)}>
                  <span className="chapter-index">0{index + 1}</span><span>{item.tab}</span><ArrowUpRight size={15} aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </section>

        <HomeAfter />
    </div>
  );
}
