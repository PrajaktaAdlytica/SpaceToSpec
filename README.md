# SpaceToSpec website

A 27-route marketing site and fictional workbench for commercial furniture specification. The site follows the approved IA and copy with the Revision Atlas visual direction. The main reveal uses Lenis and GSAP ScrollTrigger to advance from plan revision to clearance check and order impact.

## Local preview

Run `npm ci` and `npm run dev -- --port 4185` in this folder. The local preview uses http://localhost:4185/. Run `npm run build` to create route entries in `dist/client` and portable hosting output. Run `npm run test:sites` to validate the included worker and packaging contract.

## What works in the preview

- Full cross-linked route set and in-page navigation.
- Two fictional comparison cases with source tabs, visual linkage, local reviewer decisions and downloadable JSON. Print layout supports saving a PDF through the browser.
- Pilot, waitlist, contact and feedback forms validate and save drafts in the current browser session. Drafts can be downloaded or cleared.
- Optional local analytics enter a bounded allowlisted event log only after consent. Event payloads exclude case data, contact details and notes. The simulated account can rehearse qualification after the browser-local draft meets the stated criteria.
- Sign-in describes invitation-only access and routes visitors to an inquiry. The demo uses scripted fictional evidence.
- Original office, connector and drafting imagery. The branded mobile and desktop workbench images are browser captures.

No real sales intake destination, identity provider or analytics collector is configured. For a launch, connect the approved intake destination and privacy practices, configure authentication if needed, and confirm naming, hosting and domain details. Do not collect confidential project documents in public forms. The existing annual dealer-group price is published as a hypothesis.

## Deploy on Vercel

1. Open [New Project](https://vercel.com/new) and import `PrajaktaAdlytica/SpaceToSpec` from GitHub.
2. Leave Root Directory at the repository root. [vercel.json](vercel.json) sets the Vite preset, `npm ci` to install, `npm run build` to build, and `dist/client` as the output directory. The preview needs no environment variables.
3. Click **Deploy**. After the first deployment, check the homepage and open `/demo/partition-revision` directly to verify routing.
4. To use a custom domain, add it in the project's **Settings → Domains** and apply the DNS records Vercel supplies.

## Brand and verification

- [Cutaway Desk brand kit](brand/SpaceToSpec-Cutaway-Desk-Brand-Kit.zip)
- [Browser QA](design-qa.md)
