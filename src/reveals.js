import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function mountReveals(root) {
  const selection = '[data-reveal], .case-plan-panel, .case-card, .review-panel, .case-export, .intake-form, .legal-copy > section, .score-table, .account-fields, .account-activity, .case-tile, .closing-inner, .page-hero-grid > .art';
  const targets = [...root.querySelectorAll(selection)].filter(node => !node.parentElement.closest(selection));
  const compact = window.matchMedia('(max-width: 620px)').matches;
  return gsap.context(() => {
    targets.forEach((node, index) => {
      const direction = node.dataset.reveal || (index % 2 ? 'right' : 'left');
      const x = compact || direction === 'up' ? 0 : direction === 'left' ? -32 : 32;
      const y = x === 0 ? 21 : 9;
      const tween = gsap.to(node, { opacity: 1, x: 0, y: 0, duration: 0.63, ease: 'power3.out', paused: true });
      function reveal(back = false) {
        tween.pause();
        gsap.set(node, { opacity: back ? 0.65 : 0, x: back ? -x * 0.6 : x, y: back ? -y * 0.6 : y });
        tween.invalidate().restart();
      }
      // Keep first-paint content visible. Only prepare sections below the viewport.
      if (node.getBoundingClientRect().top >= window.innerHeight) gsap.set(node, { opacity: 0, x, y });
      ScrollTrigger.create({ trigger: node, start: 'top 94%', end: 'bottom 4%', onEnter: () => reveal(), onEnterBack: () => reveal(true), onLeave: () => tween.progress(1) });
    });
  }, root);
}
