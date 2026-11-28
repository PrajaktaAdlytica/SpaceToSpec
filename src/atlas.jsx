import { useLayoutEffect, useRef } from 'react';

const extents = [0, 0, 1020, 420];
const corridorCrop = [340, 76, 464, 276];
const heroDetailCrop = [494, 88, 331, 263];
const proofCrop = [338, 62, 520, 310];
const detailCrop = [570, 79, 235, 277];
const desks = [
  [359, 128, 82, 43], [459, 128, 178, 43], [637, 128, 39, 91],
  [359, 264, 82, 43], [459, 264, 82, 43], [551, 264, 86, 43],
];
const revA = 744.25;
const revB = 731.25;

export function frameAt(stage) {
  return {
    zoom: stage === 2 ? 0.78 : stage === 3 ? 0.55 : 0,
    revision: stage >= 1 ? 1 : 0,
    rule: stage >= 2 ? 1 : 0,
    proposed: stage >= 3 ? 1 : 0,
    phase: stage,
  };
}

function drawPlan(canvas, { revision, rule, proposed, phase, zoom = 0, compare = true }, view, mode, selected) {
  const context = canvas.getContext('2d');
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.round(rect.width * ratio);
  const height = Math.round(rect.height * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  const isCompact = view === 'corridor' || ((view === 'responsive' || view === 'hero') && rect.width < 560);
  let crop = extents;
  if (view === 'unknown') crop = [305, 99, 479, 238];
  else if (view === 'detail') crop = detailCrop;
  else if (isCompact) {
    crop = view === 'hero'
      ? corridorCrop.map((value, index) => value + (heroDetailCrop[index] - value) * zoom)
      : corridorCrop;
  } else {
    crop = extents.map((value, index) => value + (proofCrop[index] - value) * zoom);
  }
  const [x, y, viewWidth, viewHeight] = crop;
  const scale = Math.min(width / viewWidth, height / viewHeight);
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, width, height);
  context.save();
  context.setTransform(scale, 0, 0, scale, (width - viewWidth * scale) / 2 - x * scale, (height - viewHeight * scale) / 2 - y * scale);
  context.beginPath();
  context.rect(x, y, viewWidth, viewHeight);
  context.clip();

  const light = mode === 'paper';
  const palette = light
    ? { wall: '#334c49', line: '#415e58', grid: '#a7c0c3', dimension: '#873f2a', old: '#526f5c', revised: '#a64c64', fill: '#dce9e8', furniture: '#687b71', safe: '#405f36', focus: '#92503c' }
    : { wall: '#e2e7cd', line: '#b8c9ad', grid: '#526454', dimension: '#f7cda3', old: '#c0cda6', revised: '#f1b0bc', fill: '#2b4036', furniture: '#bc9e79', safe: '#cce8ad', focus: '#ffe2af' };
  const { wall, line, grid, dimension, old, revised, fill, furniture, safe, focus } = palette;
  const movingWall = revA + (revB - revA) * revision;
  const edge = 676 - 39 * proposed;

  function path(points, color, weight = 1, dash = []) {
    context.beginPath();
    context.setLineDash(dash);
    context.lineWidth = weight;
    context.strokeStyle = color;
    points.forEach(([px, py], index) => index === 0 ? context.moveTo(px, py) : context.lineTo(px, py));
    context.stroke();
    context.setLineDash([]);
  }

  function box(px, py, w, h, color, weight = 1, background) {
    if (background) {
      context.fillStyle = background;
      context.fillRect(px, py, w, h);
    }
    context.strokeStyle = color;
    context.lineWidth = weight;
    context.strokeRect(px, py, w, h);
  }

  function label(value, px, py, color = line, size = 12, align = 'center', weight = 600) {
    context.textAlign = align;
    context.textBaseline = 'middle';
    context.font = `${weight} ${size}px "Figtree Variable", sans-serif`;
    context.fillStyle = color;
    context.fillText(value, px, py);
  }

  function door(px, py, width, flips = false) {
    const sign = flips ? -1 : 1;
    path([[px, py], [px, py - width]], line);
    context.beginPath();
    context.strokeStyle = line;
    context.lineWidth = 0.9;
    if (flips) context.arc(px, py, width, Math.PI, Math.PI * 1.5);
    else context.arc(px, py, width, Math.PI * 1.5, Math.PI * 2);
    context.stroke();
    return px + sign * width;
  }

  function chair(px, py, rotation = 0) {
    context.save();
    context.translate(px, py);
    context.rotate(rotation);
    context.strokeStyle = furniture;
    context.lineWidth = 1.15;
    context.beginPath();
    context.roundRect(-12, -9, 24, 18, [4, 4, 2, 2]);
    context.stroke();
    path([[-9, -11], [9, -11]], furniture);
    context.restore();
  }

  if (view === 'unknown') {
    context.fillStyle = fill;
    context.fillRect(x, y, viewWidth, viewHeight);
    box(113, 67, 816, 285, wall, 3);
    path([[125, 90], [735, 90], [735, 329]], line, 3.2);
    path([[144, 326], [310, 326]], wall, 2);
    path([[360, 326], [923, 326]], wall, 2);
    door(310, 326, 50);
    for (const [dx, dy] of [[394, 142], [493, 142], [394, 246], [493, 246]]) {
      box(dx, dy, 79, 45, furniture, 1.5);
      chair(dx + 40, dy - 12);
    }
    box(631, 143, 38, 70, old, 1.5, light ? '#bbc6bc' : '#485b4c');
    path([[699, 96], [699, 330]], revision > 0 ? revised : old, 2.5, revision > 0 ? [5, 5] : []);
    label('COLUMN', 651, 230, line, 10);
    label(revision > 0 ? 'WIDTH UNREADABLE' : 'ORIGINAL DRAWING', 535, 211, dimension, 12, 'center', 800);
    if (revision > 0) {
      context.save();
      context.globalAlpha = 0.6;
      for (let index = 0; index < 9; index++) {
        path([[674, 145 + index * 8], [697, 129 + index * 8]], revised, 1);
      }
      context.restore();
    }
    context.restore();
    return;
  }

  for (let i = 0; i <= 12; i++) {
    const gx = 85 + i * 72;
    path([[gx, 34], [gx, 383]], grid, 0.75, [2, 4]);
    if (i < 12) label(String.fromCharCode(65 + i), gx + 36, 20, line, 10);
  }
  for (let i = 0; i <= 7; i++) {
    const gy = 34 + i * 49;
    path([[85, gy], [949, gy]], grid, 0.75, [2, 4]);
    if (i < 7) label(String(i + 1), 68, gy + 24.5, line, 10);
  }

  box(107, 68, 824, 283, wall, 4, fill);
  box(115, 76, 808, 266, line, 1);
  context.fillStyle = light ? '#bfd3d5' : '#23362d';
  context.fillRect(116, 327, 806, 14);
  for (let hatch = 121; hatch < 913; hatch += 7) {
    path([[hatch, 340], [hatch + 11, 328]], grid, 1);
  }
  path([[116, 326], [239, 326]], wall, 2);
  path([[272, 326], [327, 326]], wall, 2);
  path([[372, 326], [746, 326]], wall, 2);
  path([[790, 326], [840, 326]], wall, 2);
  path([[875, 326], [924, 326]], wall, 2);
  path([[291, 76], [291, 326]], wall, 3);
  path([[797, 76], [797, 326]], wall, 3);
  path([[296, 76], [296, 326]], line, 1);
  path([[802, 76], [802, 326]], line, 1);
  door(239, 326, 33);
  door(327, 326, 45);
  door(790, 326, 44, true);
  door(840, 326, 35);
  for (const anchor of [113, 291, 489, 797, 923]) {
    context.fillStyle = wall;
    context.fillRect(anchor - 6, 68, 12, 11);
  }

  box(172, 146, 61, 101, line, 1.5);
  for (const cy of [163, 196, 228]) {
    chair(162, cy, -Math.PI / 2);
    chair(243, cy, Math.PI / 2);
  }
  box(855, 163, 47, 54, line, 1.5);
  chair(843, 190, -Math.PI / 2);
  if (x < 152) label('MEETING ROOM', 202, 111, line, 11);
  label('OPEN OFFICE', 499, 231, line, 13);
  if (x + viewWidth > 902) label('FOCUS ROOM', 864, 111, line, 11);

  desks.forEach(([dx, dy, dw, dh], index) => {
    const isRemoved = index === 2;
    const faded = isRemoved ? 1 - proposed : 1;
    context.save();
    context.globalAlpha = faded;
    box(dx, dy, dw, dh, isRemoved && selected === 'desk' ? focus : furniture, isRemoved ? 2 : 1.45);
    path([[dx + 4, dy + 4], [dx + dw - 4, dy + 4]], furniture, 0.7);
    if (isRemoved) chair(dx + dw / 2, dy + dh + 12, Math.PI);
    else chair(dx + dw / 2, index < 3 ? dy - 12 : dy + dh + 12, index < 3 ? 0 : Math.PI);
    context.restore();
    if (isRemoved && proposed > 0.42) {
      context.save();
      context.globalAlpha = proposed * (selected === 'desk' ? 1 : 0.56);
      path([[dx, dy], [dx + dw, dy], [dx + dw, dy + dh], [dx, dy + dh], [dx, dy]], revised, 1.4, [5, 4]);
      context.restore();
    }
  });

  if (rule > 0.005) {
    context.save();
    context.globalAlpha = rule * (1 - proposed * 0.55);
    context.fillStyle = light ? '#d88a7e35' : '#bb667445';
    context.fillRect(676, 114, movingWall - 676, 117);
    context.beginPath();
    context.rect(676, 114, movingWall - 676, 117);
    context.clip();
    for (let offset = -117; offset < movingWall - 676; offset += 9) {
      path([[676 + offset, 231], [676 + offset + 117, 114]], revised, 0.85);
    }
    context.restore();
  }

  if (compare || revision < 0.015) path([[revA, 76], [revA, 325]], old, revision > 0.015 ? 1.3 : 2.4, revision > 0.015 ? [5, 6] : []);
  if (revision > 0.015) {
    path([[movingWall, 76], [movingWall, 325]], revised, 2.7);
    if (view !== 'detail') label('REV B', movingWall + 9, 97, revised, 10, 'left', 800);
  }

  const measure = phase === 0 ? '1,050 mm' : phase === 3 ? '1,450 mm' : '850 mm';
  const measureInk = phase === 3 ? safe : dimension;
  const measureY = 191;
  path([[edge, measureY], [movingWall, measureY]], measureInk, 1.6);
  path([[edge, measureY - 6], [edge, measureY + 6]], measureInk, 1.5);
  path([[movingWall, measureY - 6], [movingWall, measureY + 6]], measureInk, 1.5);
  path([[edge + 6, measureY - 3], [edge, measureY], [edge + 6, measureY + 3]], measureInk, 1.3);
  path([[movingWall - 6, measureY - 3], [movingWall, measureY], [movingWall - 6, measureY + 3]], measureInk, 1.3);
  const partitionInTransit = revision > 0.005 && revision < 0.995;
  const deskInTransit = proposed > 0.005 && proposed < 0.995;
  if (!partitionInTransit && !deskInTransit) {
    label(measure, (edge + movingWall) / 2, measureY - 15, measureInk, view === 'detail' ? 11 : 13, 'center', 800);
  }

  if (proposed > 0.08) {
    context.save();
    context.globalAlpha = proposed;
    if (selected === 'splice') box(629, 141, 16, 17, revised, 2.0);
    box(632, 126, 10, 10, selected === 'left' ? focus : safe, selected === 'left' ? 2.8 : 1.2, fill);
    box(632, 162, 10, 10, selected === 'right' ? focus : safe, selected === 'right' ? 2.8 : 1.2, fill);
    context.restore();
  }

  path([[107, 385], [432, 385]], line, 1);
  for (const dx of [107, 269.5, 432]) path([[dx, 381], [dx, 389]], line, 1);
  label('0', 107, 401, line, 10);
  label('2.5 m', 269.5, 401, line, 10);
  label('5 m', 432, 401, line, 10);
  context.restore();
}

export function Plan({ frame, frameRef, apiRef, view = 'full', mode = 'dark', selected, className = '', description }) {
  const canvas = useRef(null);
  const current = useRef(frame);
  current.current = frame;

  useLayoutEffect(() => {
    const element = canvas.current;
    const paint = (next) => drawPlan(element, next, view, mode, selected);
    const draw = () => paint(frameRef?.current ?? current.current);
    const observer = new ResizeObserver(draw);
    observer.observe(element);
    if (apiRef) apiRef.current = paint;
    draw();
    return () => {
      observer.disconnect();
      if (apiRef) apiRef.current = null;
    };
  }, [apiRef, frameRef, mode, selected, view]);

  useLayoutEffect(() => {
    if (!frameRef && canvas.current) drawPlan(canvas.current, frame, view, mode, selected);
  }, [frame, frameRef, mode, selected, view]);

  return <canvas ref={canvas} className={`atlas-canvas ${className}`} role="img" aria-label={description} />;
}
