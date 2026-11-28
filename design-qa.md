# SpaceToSpec website verification

## Final release check

- The approved Cutaway Desk logo loaded in the shared header, reversed lockup and footer wordmark. All 27 route entry points returned HTTP 200 with the current favicon and share-image metadata. The ten served brand files matched the packaged assets.
- The browser showed the revised hero, sticky navbar, readable branding and no page-wide horizontal overflow at 1440 px and 390 px. Desktop navigation closed with Escape and returned focus. The mobile menu exposed Demo, and the motion switch displayed the hero in the normal document flow.
- In the workbench, a plan switch and connector selection updated the evidence. The reviewed case exported JSON labeled **Reviewed example** and **DEMO · SIMULATED DATA**. The follow-up case exported **Open evidence record** with quantities pending review.
- The pilot form focused the first invalid field, saved a fictional draft in the browser session, and cleared the draft. The sign-in preview loaded the approved branding.
- The production build and all four packaging tests passed. Vercel's repository configuration publishes `dist/client` and routes deep links to their generated HTML. The browser checks ran against the local production preview.

[Homepage desktop](captures/final-qa/home-1440.jpg) · [Homepage mobile](captures/final-qa/home-390.jpg) · [Workbench desktop](captures/final-qa/reviewed-1440.jpg) · [Workbench mobile](captures/final-qa/reviewed-390.jpg)

## Initial design review

## Design and comparison

The source was the Revision Atlas concept, 946 × 1663 px, supplemented by the approved motion study and website IA. The [homepage comparison](captures/home-reference-comparison.jpg) normalizes the desktop capture to 946 px wide for placement beside the source. The [focused map comparison](captures/plan-reference-comparison.jpg) crops both sources to the revised-plan state and fits them into equal-width frames. The original concept contains only a desktop view.

- **Typography.** Newsreader display and Figtree interface lettering maintain the two-line desktop headline, restrained working labels and compact navigation. The smaller hero reflows to three balanced lines at 390 px.
- **Spacing and layout.** Cream navigation, olive plate, right-hand source crop, matcha product rail and white review surfaces carry across the design. The implemented hero includes the full approved copy and two visible actions. Products, legal information and role pages use distinct visual treatments within the palette.
- **Palette.** Pastel blue identifies drawing evidence, rose identifies the moving partition and affected parts, apricot supports the clearance warning, and matcha supports reviewed or selected states. Source, quantity and clearance labels remain readable without color.
- **Assets.** The original office, connector and drafting photographs were generated for this site. The atlas and source views use shared fictional geometry and retain change annotations. The [homepage workbench image](captures/homepage-workbench-1440.jpg) uses a rendered capture of the case. The brand symbol and favicon are original.
- **Copy.** The 27 routes follow the approved page set. Key buyer, workflow, pricing, pilot and role copy carries through the marketing experience. The proposed $30,000 per year is labeled as a planning hypothesis. Synthetic sources and reviewer decisions retain the simulation label.

## Findings and fixes

- The first desktop layout placed the headline low because the longer approved summary and CTAs shared one column. The final hero moves the actions immediately below the headline and balances the supporting summary beside it. See the [final desktop view](captures/home-1440.jpg) and [phone view](captures/home-390.jpg).
- Case and sign-in routes initially logged a GSAP warning when a marketing hero selector had no target. Motion now attaches only to elements found on the route. Both pages were retested after the change with no new warnings or errors.
- The first mobile viewport-only workbench screenshot was clipped by the capture surface after resizing. The product preview uses a crop from a verified full 390 px browser capture.

## Browser behavior verified

- All 27 approved routes loaded in the in-app browser with an intended visible page heading. Desktop navigation expanded the product menu and supported Escape. At 390 px the mobile menu exposed Demo and Pilot.
- The desktop Lenis and GSAP story pins through the original room, moved partition, failed rule and proposed kit. Backward scrolling reverses the stage. The product rail responds to its next button. Reduced motion removes the pin. The phone keeps a keyboard-operable stage control. Both checked viewport widths fit the document width.
- [Desktop reveal](captures/homepage-reveal-1440.jpg) and [mobile reveal](captures/homepage-reveal-390.jpg) show the clearance scene. Additional evidence includes the [Furniture Configurator page](captures/configurator-1440.jpg) and [product rail](captures/product-rail-1440.jpg).
- The supported case opened the previous plan, mapped a selected connector to its catalog rule, accepted the reviewer acknowledgment, and downloaded valid JSON marked “Reviewed example.” [1440 px reviewed record](captures/workbench-reviewed-1440.jpg) · [390 px reviewed record](captures/workbench-reviewed-390.jpg).
- The open case recorded a keyboard-triggered follow-up. Its JSON export retained “Open evidence record” and “Pending review.” [1440 px open record](captures/workbench-open-1440.jpg) · [390 px open record](captures/workbench-open-390.jpg). These case captures are full page and therefore taller than the tested viewport.
- The pilot form surfaced missing required fields, then saved a fictional draft and cleared it. Analytics opt-in and opt-out worked in the browser. A storage test confirmed that tracking excludes email/query fields and individual case paths, rejects unknown actions, and clears recorded events on opt-out.
- Production build generated 27 route entry points. All four included operation and packaging tests passed. A separate data check confirmed distinct routes and reviewed/open export invariants.

The preview uses browser-local intake, fictional data and invitation-only sign-in copy. It does not depend on a live operator, identity provider or deployment. Browser PDF save is available through the print layout. Native print dialogs and external hosting are outside the completed browser verification.
