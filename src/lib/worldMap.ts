// Dotted North Atlantic map computed once at build time, so it ships as plain SVG.
import DottedMap from 'dotted-map';

const map = new DottedMap({
  height: 90,
  grid: 'diagonal',
  region: { lat: { min: 30, max: 61 }, lng: { min: -84, max: 8 } },
});

const svg = map.getSVG({ radius: 0.3, color: 'currentColor', shape: 'circle' });

export const viewBox = svg.match(/viewBox="([^"]+)"/)![1];

// The wrapping <g> sets the fill, so drop the per-dot attribute and whitespace.
export const dots = svg
  .replace(/^<svg[^>]*>|<\/svg>$/g, '')
  .replaceAll(' fill="currentColor"', '')
  .replace(/>\s+</g, '><')
  .trim();

export const pin = (lat: number, lng: number) => {
  const p = map.getPin({ lat, lng })!;
  return { x: p.x, y: p.y };
};
