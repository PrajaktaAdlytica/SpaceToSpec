/* Drawn on a 24-unit grid, with a shared engraving line and a secondary detail. */
function glyph(outline, detail, fill = false) {
  return function Icon({ size = 20, weight, ...props }) {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={weight === 'bold' ? 1.9 : weight === 'light' ? 1.2 : 1.5}
      strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true" {...props}>
      <path d={outline} />
      {detail && <path d={detail} opacity={fill ? 0.12 : 0.63} fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} />}
    </svg>;
  };
}

export const ArrowDown = glyph('M12 4.5v14m-4-4 4 4 4-4');
export const ArrowUp = glyph('M12 19.5v-14m-4 4 4-4 4 4');
export const ArrowLeft = glyph('M19.5 12h-14m4-4-4 4 4 4');
export const ArrowRight = glyph('M4.5 12h14m-4-4 4 4-4 4');
export const ArrowUpRight = glyph('M6 18 17.5 6.5m-6.5 0h6.5V13');
export const ArrowDownRight = glyph('M6 6l11.5 11.5m0-6.5v6.5H11');
export const CaretDown = glyph('m6.5 9 5.5 5.5L17.5 9');
export const List = glyph('M3.5 6.5h17M3.5 12h17m-17 5.5h12');
export const X = glyph('m6.5 6.5 11 11m0-11-11 11');

export const GridFour = glyph('M7 20.5H3.5V3.5h17v17H11v-4.75a4 4 0 0 0-4 4.75M3.5 11H9V3.5','M14 8h3.5v5H14z');
export const SquaresFour = glyph('M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M7 7h10v10H7zm0 5h4v5','M13 9.75h1.5');
export const Scan = glyph('M2.5 7.5v-5h5m9 0h5v5m0 9v5h-5m-9 0h-5v-5M6 8h12v9h-5v-3.5a3.5 3.5 0 0 0-3.5 3.5H6z','M10 8v3H6m8 0h2');
export const Buildings = glyph('M2.5 21.5h19M4 21.5V10l6-2.5v14m0-16.5 8-3 2 1.25V21.5M10 5v2.5m8-4.75V21.5','M13 7.5h2m-2 4h2m-2 4h2m-9-2h1m-1 4h1');
export const Armchair = glyph('M7 11.5V7A2.5 2.5 0 0 1 9.5 4.5h5A2.5 2.5 0 0 1 17 7v4.5M5.5 18v2.5m13-2.5v2.5M5 10a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 1 0-4 0v2H7v-2a2 2 0 0 0-2-2Z','M9.5 7.5h5');
export const GitDiff = glyph('M3.5 4h6v15h-6zM14.5 4h6v15h-6zM7 7v2m-1-1h2M16.75 8h1.5','M6 13h1m-1 3h1m9.75-3h1.5m-1.5 3h1.5');
export const ClipboardText = glyph('M5 3.5h8l5 5V20H5zM13 3.5V9h5','M8 12h6.5m-6.5 3.25h4m1.5 1.25 1.25 1.25 3.75-4');
export const FileText = glyph('M5 2.75h8.5L19 8.25v13H5zM13.5 2.75v5.5H19','M8 12.5h8m-8 3h8m-8 3h5');
export const Ruler = glyph('m3 16.75 13.75-13.5 4 4-13.5 13.5zM13.5 6.5l2.25 2.25m-5 0.5 1.5 1.5m-4.25 1.25 2.25 2.25m-5 .5 1.5 1.5');
export const PlayCircle = glyph('M12 3a9 9 0 1 0 .001 18.001A9 9 0 0 0 12 3Zm-1.75 5.25 5.5 3.75-5.5 3.75z', 'M10.25 8.25 15.75 12l-5.5 3.75z', true);
export const MagnifyingGlass = glyph('M10.5 4a6.5 6.5 0 1 0 .001 13A6.5 6.5 0 0 0 10.5 4Zm4.65 11.15 4.85 4.85','M7.25 10.5a3.25 3.25 0 0 1 3.25-3.25');
export const LockKey = glyph('M6 10V8a6 6 0 0 1 12 0v2M4.5 10h15v10.5h-15zm7.5 6.5v1.75','M12 13.4a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 1 0 0-2.6Z');
export const ShieldCheck = glyph('M12 2.75c2.25 1.6 4.6 2.2 7.5 2.65v5.5c0 4.6-2.8 7.9-7.5 10.35-4.7-2.45-7.5-5.75-7.5-10.35V5.4c2.9-.45 5.25-1.05 7.5-2.65ZM8.5 11.75l2.2 2.25 4.85-5');
export const CurrencyDollar = glyph('M6 3.5h9l3 3v14H6zM15 3.5v3h3M14 10c-.5-.7-1.4-.9-2-.9-1.25 0-2 .75-2 1.6 0 2.25 4 1.3 4 3.55 0 .9-.85 1.65-2 1.65-.85 0-1.65-.3-2.25-1M12 8.5v8.15');
export const Fingerprint = glyph('M5 10a7 7 0 1 1 14 0c0 3.5-.65 6.4-1.8 8.75M8 11a4 4 0 0 1 8 0c0 4-1 7.4-2.5 10M11 11a1 1 0 0 1 2 0c0 3.65-.85 6.4-2.3 8.75','M5 12.5c0 2-.4 3.5-1 4.75m4-4.5c0 2.7-.5 4.25-1.5 5.75');
export const Gauge = glyph('M4 17.5a8.5 8.5 0 1 1 16 0M6 19.5h12M12 14.5l4.15-4.15','M6.5 13h1m4.5-4.5v1m4.5 3.5h1');
export const CircleHalf = glyph('M12 3a9 9 0 1 0 .001 18A9 9 0 0 0 12 3Zm0 0v18','M12 3a9 9 0 0 1 0 18Z', true);
export const Printer = glyph('M7 9V3.5h10V9M7 17H4V9h16v8h-3M7 14h10v6.5H7z','M16.75 11.5h.75M9.5 17.25h5');
export const CheckCircle = glyph('M12 3.25a8.75 8.75 0 1 0 .001 17.5A8.75 8.75 0 0 0 12 3.25ZM8.1 12.25l2.5 2.55 5.35-5.55');
export const PlusCircle = glyph('M12 3.25a8.75 8.75 0 1 0 .001 17.5A8.75 8.75 0 0 0 12 3.25ZM8.25 12h7.5M12 8.25v7.5');
export const WarningCircle = glyph('M12 3.25a8.75 8.75 0 1 0 .001 17.5A8.75 8.75 0 0 0 12 3.25ZM12 8v5m0 3v.15');
export const Envelope = glyph('M3 5.5h18v13H3Zm0 .5 9 7 9-7','m3.5 17 5.5-4m11.5 4-5.5-4');
export const DrawingSet = glyph('M8 20.5H4V3.5h11v3M8 6.5h8.5L20 10v10.5H8Zm8.5 0V10H20','M11 13h5.5m-5.5 3.25h5.5');
export const OpenBook = glyph('M12 6v14M12 6C9 3.5 5 3.5 3 4.5v13c3-.6 6 .15 9 2.5 3-2.35 6-3.1 9-2.5v-13C19 3.5 15 3.5 12 6Z','M6 8.5c1.5.1 3 .6 4 1.2m-4 2c1.5.1 3 .6 4 1.2m4-3.2c1-.6 2.5-1.1 4-1.2');
export const Conversation = glyph('M3.5 5h17v11h-8l-5 4v-4h-4z','M7.5 9h9m-9 3h5');
