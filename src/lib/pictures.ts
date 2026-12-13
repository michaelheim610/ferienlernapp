// Selbst gezeichnete Mini-Bilder (SVG) fuer Aufgaben: Kind + Gegenstand.
// Eigene, einfache Zeichnungen im Stil der Buchseiten - keine Kopie der Buchbilder.

export const SKIN = { light: '#f6d2b5', mid: '#e0a97e', dark: '#8a5a3c' }

type HairStyle = 'short' | 'curly' | 'pigtails' | 'bun'

export interface KidLook {
  skin?: string
  hair?: string
  style?: HairStyle
  glasses?: boolean
  cap?: string
  shirt?: string
}

const OUT = '#2a2350'

function kid({ skin = SKIN.light, hair = '#6b3e1f', style = 'short', glasses = false, cap, shirt = '#ff7a59' }: KidLook): string {
  const x = 45
  let h = ''
  // Koerper / Shirt
  h += `<path d="M${x - 26} 110 Q${x - 24} 78 ${x} 76 Q${x + 24} 78 ${x + 26} 110 Z" fill="${shirt}"/>`
  // Hals + Kopf
  h += `<rect x="${x - 6}" y="66" width="12" height="12" fill="${skin}"/>`
  h += `<circle cx="${x}" cy="48" r="22" fill="${skin}"/>`
  // Haare
  if (style === 'short')
    h += `<path d="M${x - 22} 46 Q${x - 22} 22 ${x} 24 Q${x + 22} 22 ${x + 22} 46 Q${x + 14} 32 ${x} 33 Q${x - 14} 32 ${x - 22} 46 Z" fill="${hair}"/>`
  if (style === 'curly')
    h +=
      [-18, -9, 0, 9, 18].map((d) => `<circle cx="${x + d}" cy="${30 + Math.abs(d) / 3}" r="9" fill="${hair}"/>`).join('') +
      `<circle cx="${x - 21}" cy="44" r="7" fill="${hair}"/><circle cx="${x + 21}" cy="44" r="7" fill="${hair}"/>`
  if (style === 'pigtails')
    h += `<path d="M${x - 22} 46 Q${x - 22} 22 ${x} 24 Q${x + 22} 22 ${x + 22} 46 Q${x + 12} 30 ${x} 31 Q${x - 12} 30 ${x - 22} 46 Z" fill="${hair}"/><circle cx="${x - 28}" cy="52" r="8" fill="${hair}"/><circle cx="${x + 28}" cy="52" r="8" fill="${hair}"/>`
  if (style === 'bun')
    h += `<circle cx="${x}" cy="20" r="9" fill="${hair}"/><path d="M${x - 22} 50 Q${x - 24} 22 ${x} 24 Q${x + 24} 22 ${x + 22} 50 Q${x + 16} 32 ${x} 32 Q${x - 16} 32 ${x - 22} 50 Z" fill="${hair}"/>`
  if (cap)
    h += `<path d="M${x - 22} 40 Q${x} 14 ${x + 22} 40 Z" fill="${cap}"/><rect x="${x - 4}" y="36" width="32" height="6" rx="3" fill="${cap}"/>`
  // Gesicht
  h += `<circle cx="${x - 8}" cy="50" r="2.6" fill="${OUT}"/><circle cx="${x + 8}" cy="50" r="2.6" fill="${OUT}"/>`
  h += `<path d="M${x - 7} 59 Q${x} 65 ${x + 7} 59" stroke="${OUT}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
  h += `<circle cx="${x - 14}" cy="57" r="3" fill="#ff9aa2" opacity=".6"/><circle cx="${x + 14}" cy="57" r="3" fill="#ff9aa2" opacity=".6"/>`
  if (glasses)
    h += `<g stroke="${OUT}" stroke-width="2" fill="none"><circle cx="${x - 8}" cy="50" r="6"/><circle cx="${x + 8}" cy="50" r="6"/><path d="M${x - 2} 50 H${x + 2}"/></g>`
  return h
}

const objects = {
  table: (c: string) =>
    `<g stroke="${OUT}" stroke-width="2"><rect x="88" y="62" width="56" height="9" rx="2" fill="${c}"/><rect x="92" y="71" width="6" height="30" fill="${c}"/><rect x="134" y="71" width="6" height="30" fill="${c}"/></g>`,
  glue: (c: string) =>
    `<g stroke="${OUT}" stroke-width="2"><rect x="104" y="52" width="24" height="50" rx="4" fill="${c}"/><rect x="102" y="40" width="28" height="14" rx="4" fill="${OUT}"/><rect x="106" y="66" width="20" height="18" rx="2" fill="#fff"/></g><text x="116" y="79" font-size="6" font-weight="800" text-anchor="middle" fill="${OUT}">GLUE</text>`,
  sharpener: (c: string) =>
    `<g stroke="${OUT}" stroke-width="2"><rect x="96" y="60" width="40" height="34" rx="6" fill="${c}"/><circle cx="116" cy="77" r="7" fill="#444"/><rect x="128" y="64" width="6" height="12" fill="#c9c9c9"/></g>`,
  chair: (c: string) =>
    `<g stroke="${OUT}" stroke-width="2" fill="${c}"><rect x="96" y="34" width="8" height="66"/><rect x="132" y="34" width="8" height="66"/><rect x="96" y="34" width="44" height="18" rx="3"/><rect x="92" y="66" width="52" height="8" rx="2"/><rect x="96" y="74" width="6" height="26"/><rect x="134" y="74" width="6" height="26"/></g>`,
  ruler: (c: string) =>
    `<g transform="rotate(-18 116 82)"><rect x="80" y="74" width="74" height="16" rx="2" fill="${c}" stroke="${OUT}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8]
      .map((i) => `<path d="M${86 + i * 8} 74 v${i % 2 ? 5 : 8}" stroke="${OUT}" stroke-width="1.5"/>`)
      .join('')}</g>`,
  pencilcase: (c: string, c2?: string) =>
    `<g stroke="${OUT}" stroke-width="2"><rect x="88" y="66" width="56" height="28" rx="12" fill="${c}"/>${
      c2 ? `<rect x="89" y="81" width="54" height="12" rx="6" fill="${c2}" stroke="none"/>` : ''
    }<path d="M92 72 H140" stroke-dasharray="3 3"/><circle cx="141" cy="72" r="3" fill="#ddd"/></g>`,
  schoolbag: (c: string) =>
    `<g stroke="${OUT}" stroke-width="2"><path d="M104 46 Q116 34 128 46" fill="none" stroke-width="4"/><rect x="96" y="46" width="40" height="54" rx="10" fill="${c}"/><rect x="102" y="74" width="28" height="18" rx="5" fill="${c}" opacity=".85"/><rect x="113" y="74" width="6" height="6" fill="#ffd23f"/></g>`
}

export type ObjectKind = keyof typeof objects

/** Bild: Kind links, Gegenstand rechts in der gewuenschten Farbe (optional zweite Farbe). */
export function scene(look: KidLook, object: ObjectKind, color: string, color2?: string): string {
  return `<svg viewBox="0 0 150 110" role="img" xmlns="http://www.w3.org/2000/svg">${kid(look)}${objects[object](color, color2)}</svg>`
}
