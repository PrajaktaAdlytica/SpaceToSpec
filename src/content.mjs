export const casePath = '/demo/partition-revision';
export const openPath = '/demo/incomplete-evidence';
export const examplePath = '/resources/annotated-example';
export const scorePath = '/resources/evaluation-scorecard';
export const pilot = ['Request a paid pilot', '/pilot'];
export const demo = ['Explore the fictional demo', '/demo'];

export const products = [
  {
    name: 'Floor Plan Capture', path: '/products/floor-plan-capture', visual: 'plan', tone: 'blue',
    offer: 'Read room dimensions, openings and fixed obstacles from plan revisions. Return to the drawing wherever a measurement needs confirmation.',
    title: 'Start with room dimensions your team can check.',
    intro: "Read a room’s outline, dimensions and fixed obstacles from a supplied floor plan. Keep drawing versions and original annotations available to the specifier, including uncertain or conflicting measurements.",
    primary: ['See the drawing evidence', casePath + '#sources'],
    secondary: ['Explore Furniture Configurator', '/products/furniture-configurator'],
    sections: [
      ['Capture the constraints.', 'Tag walls, openings, columns and other fixed obstacles on the versioned PDF. Show source sheet and the region used for each extracted value.', 'plan'],
      ['Review uncertain measurements.', 'When a crop hides a dimension or scale cannot be established, mark it for confirmation. The reviewer records the approved site measurement when available.', 'open', ['Inspect incomplete evidence', openPath]],
      ['Send confirmed geometry forward.', 'Use approved dimensions and source versions in the configuration review.', 'workflow', ['Explore Furniture Configurator', '/products/furniture-configurator']],
    ],
    faq: ['What inputs are needed?', 'Begin with a permitted PDF and its revision metadata. Confirm scale, units, supported layouts and formats during discovery.'],
  },
  {
    name: 'Furniture Configurator', path: '/products/furniture-configurator', visual: 'hardware', tone: 'peach',
    offer: 'Compose furniture kits within approved compatibility and clearance rules. See which screens, connectors and accessories a layout requires.',
    title: 'See how the room and catalog shape the kit.',
    intro: 'Compose a proposed furniture configuration inside a real room using approved manufacturer product rules and clearances. Track the connectors, screens and accessories each arrangement depends on.',
    primary: ['See the clearance check', casePath + '#sources'], secondary: ['Explore Bill of Materials Comparison', '/products/bill-of-materials-comparison'],
    sections: [
      ['Build from an approved catalog.', 'The catalog manager supplies catalog versions and maintains compatibility and accessory rules.', 'catalog'],
      ['Check the whole arrangement.', 'Compare the proposed furniture footprints and clearance envelopes. In the fictional case the desk physically fits. The approved minimum clearance still changes which desk and connectors belong in the kit.', 'clearance', ['See the clearance check', casePath + '#sources']],
      ['Identify incomplete rules.', 'An unresolved catalog rule or missing measurement keeps the affected finding open for the reviewer.', 'open', ['Inspect incomplete evidence', openPath]],
    ],
    faq: ['Can we bring our current catalog?', 'Confirm catalog rights, rule detail and the current configurator or export format during the evaluation.'],
  },
  {
    name: 'Bill of Materials Comparison', path: '/products/bill-of-materials-comparison', visual: 'delta', tone: 'pink',
    offer: 'Compare two plan revisions and their part lists. Review added, removed and quantity-changed components against the drawing and rule that prompted them.',
    title: 'See exactly what the revision changes.',
    intro: 'Compare two versions of a drawing and their proposed parts lists. See each component’s before and after quantity, inspect the related rule and record the reviewer’s decision.',
    primary: ['Inspect the fictional case', casePath], secondary: pilot,
    sections: [
      ['Follow the reason behind the change.', 'A moving partition reduces clearance from 1,050 mm to 850 mm. Compare the original six-desk kit with the proposed five-desk configuration and its new termination connectors.', 'clearance'],
      ['Review changes line by line.', 'Select a changed desk or connector, read the relevant source and leave the finding open or record a reviewed decision.', 'workbench', ['Open the workbench', casePath]],
      ['Hold unsupported changes.', 'Where a drawing lacks an authoritative measurement, report what is missing and who needs to confirm it.', 'open', ['Inspect incomplete evidence', openPath]],
      ['Compare with your existing baseline.', 'The paid evaluation uses one catalog and tests missed part changes, active review time and uncertain dimensions against the current process and final order.', 'score', ['See the evaluation scorecard', scorePath]],
    ],
  },
  {
    name: 'Specification Export', path: '/products/specification-export', visual: 'export', tone: 'matcha',
    offer: 'Package a reviewed specification, component list and installation notes with source versions and decision status.',
    title: 'Hand off the reviewed specification.',
    intro: 'Create a proposed handoff record that contains the approved specification, reviewed component list, installation notes, source versions and decisions. Preserve the status of open findings and carry their owners into follow-up.',
    primary: ['View the sample export', examplePath], secondary: pilot,
    sections: [
      ['Carry the source trail.', 'Keep plan revision, catalog rule, reviewer role and review date with the parts change.', 'review'],
      ['Keep unresolved findings visible.', 'An open case can export an unresolved evidence record. A reviewed example shows that status in the export. Your team confirms dimensions, product availability and clearance before any order or installation action.', 'open', ['Open the unresolved example', openPath]],
      ['Fit the buyer’s handoff.', 'Test sample output fields against the format used by the buyer, including catalog and BOM IDs, quantities and notes.', 'export'],
    ],
    faq: ['What can I inspect today?', 'Download a fictional comparison record showing the before and after quantities and their evidence.'],
  },
];

export const audiences = [
  {
    path: '/solutions/dealerships', name: 'Contract furniture dealerships', title: 'Check a late revision against the parts you intend to order.',
    intro: 'Start with a closed fit-out, the configurator you already use and the final order your team reviewed.',
    offer: 'Compare a revised client plan with parts prepared in your current specification workflow. Track the manual checks still needed before handoff.',
    action: 'Explore dealership workflows', primary: ['Discuss a dealer pilot', '/pilot?audience=dealership'], visual: 'office', tone: 'matcha',
    sections: [
      ['One partition, one changed kit.', 'See which desk and connectors are affected when a clearance requirement meets a late room revision.', 'plan', ['Inspect the fictional case', casePath]],
      ['Use your existing revision baseline.', 'Replay a resolved job alongside your dealer configurator, parts order and the manual checks your team already performs.', 'delta'],
      ['Bring the people who own the decision.', 'Name the budget owner, the person who can authorize the catalog, and the specifier who reviewed the final order.', 'intake'],
    ],
  },
  {
    path: '/solutions/manufacturers', name: 'Furniture manufacturers', title: 'Test one catalog across a dealer workflow.',
    intro: 'Sponsor a comparison with a participating dealer. Agree who can authorize the rules, supply versions and review accessory dependencies.',
    offer: 'Sponsor a one-catalog evaluation across a dealer workflow. Identify who owns catalog rules, permission to use them and each accessory exception.',
    action: 'Explore manufacturer workflows', primary: ['Discuss a sponsored pilot', '/pilot?audience=manufacturer'], visual: 'hardware', tone: 'peach',
    sections: [
      ['Start with approved catalog evidence.', 'Supply one version of the catalog along with its clearance, compatibility and accessory rules. Confirm who may use it for the evaluation.', 'catalog'],
      ['Connect the sponsor and dealership.', 'Identify the budget owner, catalog manager and reviewer. Use the dealer’s actual workflow as the comparison baseline.', 'intake', ['Inspect the simulated account', '/demo/buyer-account']],
      ['Scope catalog publishing separately.', 'Discuss how approved rule updates and accessory exceptions would be maintained across participating dealers.', 'pricing', ['Explore pricing and scope', '/pricing']],
    ],
  },
  {
    path: '/solutions/specification-teams', name: 'Specification and interiors teams', title: 'Give every proposed change a source and reviewer.',
    intro: 'Inspect original plan annotations, clearance checks and part quantities before preparing a revised specification.',
    offer: 'Reconcile a site measurement, the proposed kit and its ordering implications in one review.',
    action: 'Explore specification workflows', primary: ['Explore the workbench', casePath], visual: 'plan', tone: 'blue',
    sections: [
      ['Inspect the drawing at the right scale.', 'Check the source reference, original and revised annotations and the reported clearance before reviewing the proposed change.', 'plan'],
      ['Confirm the review checklist.', 'Validate site dimensions, availability and clearance. Record the decision and carry the source versions forward.', 'review'],
      ['Hold a finding when evidence is incomplete.', 'Assign a follow-up for an unreadable dimension, missing scale or catalog exception before preparing the approved scope.', 'open', ['Inspect the open case', openPath]],
    ],
  },
];

export const faq = [
  ['Does this replace our configurator?', 'The proposed evaluation runs alongside your existing process. We compare its result with your current configurator and final order, including cases that still require manual review.'],
  ['Can we use our own plans in the public demo?', 'The walkthrough uses fictional documents. For an evaluation, agree access and file handling with the named data owner before sharing plans.'],
  ['What happens if the catalog rules are incomplete?', 'The proposed comparison marks the finding open and calls out the missing rule or site measurement. The specifier decides how to resolve it.'],
  ['Who should join discovery?', 'Invite the head of specification or budget owner, the person who manages catalog data and the reviewer who knows the current process. A manufacturer may sponsor a dealer evaluation.'],
  ['How is an evaluation priced?', 'The comparison is quoted for the agreed catalog, records and review scope. Annual dealer-group licensing and catalog publishing are separate proposed scopes.'],
];

export const pricing = [
  { name: 'Paid evaluation', price: 'Scoped quote', note: 'One manufacturer catalog and a defined comparison protocol. Scope and fee agreed during discovery.' },
  { name: 'Annual dealer-group license', price: '30 000 CZK per year', note: 'Proposed commercial model. This is the planning estimate under evaluation.' },
  { name: 'Catalog publishing add-on', price: 'Quoted separately', note: 'Proposed scope for authorized rule publishing and maintenance.' },
];

export const requiredRecords = [
  'Original and revised PDFs', 'Final parts order or reconciled baseline', 'Authorized catalog and accessory rules', 'Confirmed site dimensions where available', 'A budget owner, data owner and named reviewer',
];

export const resources = [
  ['Annotated example', 'Follow one partition move through four affected order lines.', examplePath, 'plan', 'Fictional record'],
  ['Evaluation scorecard', 'Define the baseline and compare 40 completed fit-outs.', scorePath, 'score', 'Evaluation protocol'],
  ['Sources', 'Review the market references behind the proposed workflow.', '/resources/sources', 'catalog', 'Research'],
];

export const sources = [
  ['Configura · CET Commercial Interiors', 'Manufacturer catalog configuration, quotes and bills of materials.', 'https://www.configura.com/products/cet/commercial-interiors'],
  ['Configura · Spec', 'Specifications, validation and export in commercial interiors.', 'https://www.configura.com/products/spec'],
  ['Cyncly · Office', 'Commercial furniture design and specification workflows.', 'https://www.cyncly.com/product-overviews/office'],
  ['pCon · basket', 'Commercial furniture product configuration and quotations.', 'https://pcon-solutions.com/basket/'],
];

export const scoreRows = [
  ['Missed part changes', 'Required additions, removals and quantity changes missed against the adjudicated final order. Show misses per fit-out and by severity.'],
  ['Incorrect proposed changes', 'False changes and unsupported suggestions promoted to reviewed status. Report order-critical cases individually.'],
  ['Active specification time', 'Minutes to prepare, review, correct and export each case. Separate setup time from recurring time.'],
  ['Uncertain dimensions flagged', 'Correct flags, missed uncertainty and false flags against reviewer adjudication. Report unknowns independently.'],
  ['Resolution and permissions', 'Manual follow-up, evidence gaps, catalog coverage and authorization constraints.'],
  ['Commercial decision', 'Signed outcome, price feedback, renewal owner, willingness to pay, implementation effort and next step.'],
];

export const pages = {
  '/news': { name: 'News', title: 'News from SpaceToSpec.', intro: 'Company announcements from our team in Praha, Czechia.', visual: 'office' },
  '/news/redqueen-fund-investment': { name: 'RedQueen Fund investment', title: 'SpaceToSpec announces US$525,000 in funding from RedQueen Fund.', intro: '13. 2. 2026 · Praha, Czechia', visual: 'office' },
  '/platform': { name: 'Platform', title: 'Follow a room revision through to the specification.', intro: 'Bring drawing revisions and approved catalog rules into a shared record. SpaceToSpec is designed to help teams identify probable changes, review the evidence behind them and prepare the approved scope for handoff.', visual: 'workflow', primary: ['Inspect the comparison', casePath], secondary: pilot, sections: [
    ['Four stages, one record.', 'Floor Plan Capture establishes the drawing geometry. Furniture Configurator checks the furniture kit. Bill of Materials Comparison surfaces the changed order lines. Specification Export carries the reviewed decisions and open issues forward.', 'workflow'],
    ['Each change has a source.', 'The workbench keeps versioned plans, rule references, proposed quantities and reviewer decisions together.', 'workbench'],
    ['Review authority stays with your team.', 'The catalog and specification manager maintains approved rules and confirms the final specification. A specifier checks dimensions, availability and clearance.', 'review'],
    ['Evaluate the comparison first.', 'Replay a one-catalog revision alongside the process your team already uses.', 'score', ['Inspect the fictional case', casePath]],
  ] },
  '/solutions': { name: 'Solutions', title: 'Where a room revision becomes a specification decision.', intro: 'Follow the roles that review the drawing, maintain the catalog and prepare the handoff.', visual: 'plan', primary: ['Choose your workflow', '#workflows'] },
  '/demo': { name: 'Demo', title: 'See what happens after a partition moves.', intro: 'Compare plan versions and inspect the catalog rule. Rehearse a reviewer decision or see how the workbench handles incomplete evidence.', visual: 'workbench', primary: ['Open the partition case', casePath], secondary: ['Simulated buyer account', '/demo/buyer-account'] },
  '/pricing': { name: 'Pricing', title: 'Begin with a one-catalog paid evaluation.', intro: 'Scope the data access, reviewer time and comparison deliverable during discovery. The annual dealer-group price hypothesis is 30 000 CZK, with catalog publishing quoted separately.', visual: 'pricing', primary: pilot },
  '/pilot': { name: 'Paid pilot', title: 'Request a paid evaluation.', intro: 'Tell us about the last revision your team reconciled. Bring the people who own the budget, records and final review.', visual: 'intake', primary: ['Request a paid pilot', '#pilot-form'], secondary: ['See the evaluation scorecard', scorePath] },
  '/resources': { name: 'Resources', title: 'Inspect the decision and how we would measure it.', intro: 'Download the annotated fictional example, read the evaluation scorecard or check the market references.', visual: 'export', primary: ['Open the annotated example', examplePath] },
  [examplePath]: { name: 'Annotated example', title: 'One partition change, four affected order lines.', intro: 'Follow the clearance rule to one removed desk, one removed shared connector and two new termination connectors.', visual: 'plan', primary: ['Download sample comparison record', '#sample-record'], secondary: ['Inspect the fictional case', casePath] },
  [scorePath]: { name: 'Evaluation scorecard', title: 'Agree on the comparison before running it.', intro: 'Replay 40 completed fit-outs and compare missed part changes, active specification time and uncertain dimensions flagged.', visual: 'score', primary: ['Discuss evaluation scope', '/pilot'] },
  '/resources/sources': { name: 'Sources', title: 'Research behind the proposed workflow.', intro: 'Configura documents commercial interior design, specification and BOM generation. The pilot compares SpaceToSpec with the process each buyer actually uses.', visual: 'catalog', primary: ['View the evaluation scorecard', scorePath] },
  '/trust': { name: 'Trust', title: 'Know which sources support a decision.', intro: 'Use approved plans and catalog rules. Record evidence gaps and the person responsible for review.', visual: 'review', primary: ['Discuss catalog permissions', '/pilot'], sections: [
    ['Use permissioned records.', 'Participating organizations authorize their drawings, site measurements and catalog rules for use. In discovery, agree which records are in scope and who can access them.', 'catalog'],
    ['Leave human decisions visible.', 'The catalog manager maintains approved rules. Specifiers confirm dimensions, product availability and clearance before a handoff.', 'review'],
    ['Hold unsupported findings.', 'Unclear scale, incomplete catalog rules and missing dimensions remain visible as open evidence, with an owner and follow-up.', 'open', ['See the open case', openPath]],
    ['Understand preview data use.', 'The public preview contains fictional records. Optional event tracking excludes case records, contact details and form text.', 'privacy', ['Read privacy information', '/privacy']],
  ] },
  '/feedback': { name: 'Feedback', title: 'Tell us what you would check next.', intro: 'Which change would your team catch in its current workflow? Which evidence would you need to act?', visual: 'review', primary: ['Submit walkthrough feedback', '#feedback-form'] },
  '/team': { name: 'Team', intro: 'Meet the people behind the furniture specification.' },
  '/about': { name: 'About', title: 'Make room revisions easier to review.', intro: 'Our goal is to help specifiers and design teams put versioned plans, approved catalog rules and reviewed changes into a usable record. SpaceToSpec is at the evaluation planning stage.', visual: 'office', primary: ['Contact SpaceToSpec', '/contact'], sections: [
    ['Our vision.', 'Help office furniture manufacturers and dealers specify compatible products for a real floor plan, and see what needs to change when the room layout changes.', 'plan'],
    ['Our mission.', 'Put source evidence beside the suggested parts list, so specifiers know what is supported and where a measurement or catalog rule still needs confirmation.', 'workflow'],
    ['Who is involved.', 'Furniture specifiers and design teams prepare the reviewed layout. Catalog managers maintain approved compatibility and clearance rules. Specification leads decide which cases to evaluate.', 'review'],
  ] },
  '/contact': { name: 'Contact', title: 'Talk to SpaceToSpec.', intro: 'Choose an evaluation, manufacturer partnership or general inquiry and tell us how to reach you.', visual: 'office', primary: ['Send an inquiry', '#contact-form'], secondary: pilot },
  '/sign-in': { name: 'Sign in', title: 'Sign in to your specification workspace.', intro: 'Workspace access is by invitation. Explore the public fictional case while access is being arranged.', visual: 'plan', primary: demo },
  '/privacy': { name: 'Privacy', title: 'Privacy and data use.', intro: 'The public demo uses fictional records. Contact and pilot forms ask for business contact information and the scope of your inquiry. Review your follow-up preference before sending.', primary: ['Contact SpaceToSpec', '/contact'] },
  '/terms': { name: 'Terms', title: 'Using the SpaceToSpec preview.', intro: 'The walkthrough illustrates proposed workflows using fictional case records. Qualified specifiers confirm site dimensions, availability and clearances before purchase or installation.', primary: ['Contact SpaceToSpec', '/contact'] },
};

export const knownRoutes = ['/', ...products.map(item => item.path), ...audiences.map(item => item.path), ...Object.keys(pages), casePath, openPath, '/demo/buyer-account'];
