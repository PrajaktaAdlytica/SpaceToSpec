export const simulation = 'DEMO · SIMULATED DATA';
export const organization = 'Bracken Form Contract Interiors';
export const parts = [
  { key: 'desk', name: 'End desk module', id: 'L-DESK-140', before: 6, after: 5, rule: 'CL-04', reason: 'Removing the end desk restores clearance at the revised partition.' },
  { key: 'splice', name: 'Shared screen splice', id: 'L-SPLICE-01', before: 1, after: 0, rule: 'CON-12', reason: 'The shared splice was used across the removed bay.' },
  { key: 'left', name: 'Left end connector', id: 'L-END-L', before: 0, after: 1, rule: 'CON-12', reason: 'The remaining left edge requires its own end fitting.' },
  { key: 'right', name: 'Right end connector', id: 'L-END-R', before: 0, after: 1, rule: 'CON-12', reason: 'The remaining right edge requires its own end fitting.' },
];

const catalog = { id: 'STS-CAT-04', title: 'Lattice Works Series L', version: 'v1.4', date: '12 November 2026', kind: 'Catalog rule', evidence: 'CL-04 requires 1,000 mm at this condition. CON-12 uses distinct left and right end fittings when the shared splice no longer applies.' };
export const cases = {
  partition: {
    id: 'STS-DEMO-017', title: 'Alderbank Annex', subtitle: 'Partition revision', route: '/demo/partition-revision',
    sheet: 'A-201', reviewer: 'Mira Vale', role: 'Specification lead', description: 'One moved partition. Four affected order lines.',
    finding: 'The revised aisle is 850 mm with the original kit. Removing the end desk restores a 1,450 mm aisle and requires two new end fittings.',
    gap: 'None in the fictional comparison. Site dimensions, availability and clearance require specifier confirmation.',
    sources: [
      { id: 'STS-FP-017-A', title: 'Level 2 plan, A-201', version: 'Rev A', date: '18 November 2026', kind: 'Previous drawing', evidence: 'Six desk positions and a 1,050 mm clear aisle.' },
      { id: 'STS-FP-017-B', title: 'Level 2 plan, A-201', version: 'Rev B', date: '20 November 2026', kind: 'Revised drawing', evidence: 'Partition shifts inward 200 mm. Retaining all six desks leaves 850 mm at the pinch point.' },
      catalog,
      { id: 'STS-SITE-017', title: 'Site dimension note', version: 'Site note', date: '21 November 2026', kind: 'Dimension note', evidence: 'Confirms the revised partition position. Removing the 600 mm-deep end desk restores 1,450 mm of clearance.' },
      { id: 'STS-BOM-017-A', title: 'Previous parts list', version: 'Rev A', date: '18 November 2026', kind: 'Parts list', evidence: 'Baseline quantities for the four affected order lines.' },
    ],
  },
  incomplete: {
    id: 'STS-DEMO-024', title: 'Merevale Studio', subtitle: 'Incomplete drawing', route: '/demo/incomplete-evidence',
    sheet: 'A-104', reviewer: 'Oren Pike', role: 'Project specifier', description: 'A cropped scan leaves the clearance and affected quantities open.',
    finding: 'A clearance change may affect an end bay. Exact width and parts changes remain unresolved.',
    gap: 'The clear width dimension is unreadable and the revised crop has no scale mark.',
    sources: [
      { id: 'STS-FP-024-A', title: 'Open office, A-104', version: 'Rev A', date: '17 November 2026', kind: 'Previous drawing', evidence: 'Shows the original column-to-desk clearance.' },
      { id: 'STS-FP-024-B', title: 'Open office, A-104', version: 'Rev B', date: '22 November 2026', kind: 'Revised drawing', evidence: 'The column-to-desk dimension is unreadable and the crop has no scale reference.' },
      catalog,
    ],
  },
};

const installation = 'Confirm the revised partition location, clearance, availability and connector orientation against approved site and catalog records before handoff.';

export function exportRecord(record, review = null, preparedAt = new Date().toISOString()) {
  const reviewed = review?.kind === 'reviewed' && record.id === cases.partition.id;
  return {
    label: simulation,
    status: reviewed ? 'Reviewed example' : 'Open evidence record',
    id: record.id,
    organization,
    title: record.title,
    reviewer: record.reviewer,
    reviewerRole: record.role,
    sources: record.sources,
    finding: record.finding,
    unresolvedGap: reviewed ? null : review?.note || record.gap,
    parts: record === cases.partition ? parts.map((part) => ({ id: part.id, name: part.name, previous: part.before, proposed: part.after, change: part.after - part.before, rule: part.rule })) : [],
    quantityStatus: record === cases.incomplete ? 'Pending review' : reviewed ? 'Reviewed in demo' : 'Proposed only',
    review,
    nextStep: record === cases.incomplete ? 'Obtain a scaled drawing or confirmed site dimension.' : reviewed ? 'Carry the reviewed example into the fictional export.' : 'Review the suggested changes with the assigned specifier.',
    installation,
    preparedAt,
  };
}

export const sampleReview = { kind: 'reviewed', date: '2026-11-24T12:00:00.000Z', note: 'Reviewed the revised aisle measurement and both end fittings. Carry the four proposed line changes into the example record.' };
export const reviewedSample = exportRecord(cases.partition, sampleReview, '2026-11-24T12:00:00.000Z');

export function downloadJson(data, filename) {
  const file = new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(file);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function downloadRecord(record) {
  const status = record.status.toLowerCase().replaceAll(' ', '-');
  downloadJson(record, `space-to-spec-${record.id}-${status}-simulated-data.json`);
}
