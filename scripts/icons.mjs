// Rebuilds the inline SVG icon sprite in site/index.html from the icon packages.
import { readFileSync, writeFileSync } from 'node:fs';
import { siWhatsapp } from 'simple-icons';

const root = new URL('../', import.meta.url);
const lucide = [
  'sun', 'moon', 'menu', 'x', 'phone', 'map-pin', 'navigation', 'plus', 'chevron-down', 'users', 'leaf',
  'snowflake', 'wifi', 'shower-head', 'zap', 'brush-cleaning', 'square-parking', 'trees',
  'waves', 'binoculars', 'kayak', 'cable', 'footprints', 'circle-dot', 'sailboat',
  'mountain', 'flashlight', 'paw-print', 'dam', 'plane', 'train-front', 'car', 'bus-front', 'clock',
];

const symbols = lucide.map((name) => {
  const svg = readFileSync(new URL(`node_modules/lucide-static/icons/${name}.svg`, root), 'utf8');
  const body = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s*\n\s*/g, '');
  return `<symbol id="i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${body}</symbol>`;
});
symbols.push(`<symbol id="i-whatsapp" viewBox="0 0 24 24" fill="currentColor"><path d="${siWhatsapp.path}"/></symbol>`);

const file = new URL('site/index.html', root);
const html = readFileSync(file, 'utf8');
const marker = /<!-- icons:start -->[\s\S]*?<!-- icons:end -->/;
if (!marker.test(html)) throw new Error('Icon markers not found in site/index.html');
const sprite = `<!-- icons:start -->\n<svg xmlns="http://www.w3.org/2000/svg" style="display:none">\n${symbols.join('\n')}\n</svg>\n<!-- icons:end -->`;
writeFileSync(file, html.replace(marker, () => sprite));
console.log(`icons: ${symbols.length} written`);
