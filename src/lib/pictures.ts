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

// ============================================================================
// BODY (Buch S. 12): Kind von vorne, roter Kreis + Pfeil zeigt auf einen Koerperteil
// ============================================================================

export type BodyPart =
  | 'head' | 'eye' | 'ear' | 'nose' | 'mouth' | 'tooth' | 'shoulder' | 'arm'
  | 'hand' | 'finger' | 'tummy' | 'leg' | 'knee' | 'foot' | 'toe'

// Mittelpunkt + Radius der Markierung je Koerperteil
const PART_SPOT: Record<BodyPart, [number, number, number]> = {
  head: [75, 26, 24],
  eye: [68, 27, 5],
  ear: [56, 29, 5],
  nose: [75, 33, 4],
  mouth: [75, 41, 7],
  tooth: [72, 41, 3.5],
  shoulder: [60, 55, 6],
  arm: [49, 72, 7],
  hand: [41, 97, 8],
  finger: [33, 104, 3.5],
  tummy: [75, 82, 11],
  leg: [66, 110, 7],
  knee: [66, 123, 5],
  foot: [62, 148, 7],
  toe: [53, 150, 3]
}

function bodyKid(): string {
  const skin = SKIN.light
  let h = ''
  // Beine (barfuss) mit Knie
  h += `<g stroke="${OUT}" stroke-width="2" fill="${skin}">`
  h += `<path d="M62 100 L60 146 L72 146 L72 100 Z"/><path d="M78 100 L78 146 L90 146 L88 100 Z"/>`
  h += `<ellipse cx="61" cy="148" rx="10" ry="5"/><ellipse cx="89" cy="148" rx="10" ry="5"/>`
  h += `</g>`
  h += `<path d="M62 123 q4 -3 9 0 M79 123 q4 -3 9 0" stroke="${OUT}" stroke-width="1.5" fill="none"/>`
  // Zehen
  h += [52, 56, 60].map((x) => `<circle cx="${x}" cy="150" r="2" fill="${skin}" stroke="${OUT}" stroke-width="1"/>`).join('')
  h += [90, 94, 98].map((x) => `<circle cx="${x}" cy="150" r="2" fill="${skin}" stroke="${OUT}" stroke-width="1"/>`).join('')
  // Shorts
  h += `<path d="M58 92 H92 L92 108 L77 108 L75 100 L73 108 L58 108 Z" fill="#4a90e2" stroke="${OUT}" stroke-width="2"/>`
  // Arme
  h += `<g stroke="${OUT}" stroke-width="2" fill="${skin}">`
  h += `<path d="M58 54 L40 92 L48 95 L64 62 Z"/><path d="M92 54 L110 92 L102 95 L86 62 Z"/>`
  h += `<circle cx="42" cy="97" r="7"/><circle cx="108" cy="97" r="7"/>`
  h += `</g>`
  // Finger
  h += [[33, 104], [37, 106], [42, 106], [46, 104]].map(([x, y]) => `<path d="M42 100 L${x} ${y}" stroke="${OUT}" stroke-width="3.2" stroke-linecap="round"/><path d="M42 100 L${x} ${y}" stroke="${skin}" stroke-width="1.6" stroke-linecap="round"/>`).join('')
  h += [[117, 104], [113, 106], [108, 106], [104, 104]].map(([x, y]) => `<path d="M108 100 L${x} ${y}" stroke="${OUT}" stroke-width="3.2" stroke-linecap="round"/><path d="M108 100 L${x} ${y}" stroke="${skin}" stroke-width="1.6" stroke-linecap="round"/>`).join('')
  // Oberkoerper (T-Shirt) mit Bauchnabel
  h += `<path d="M58 52 Q75 46 92 52 L94 94 H56 Z" fill="#ffd23f" stroke="${OUT}" stroke-width="2"/>`
  h += `<circle cx="75" cy="84" r="1.6" fill="${OUT}"/>`
  // Hals + Kopf
  h += `<rect x="70" y="44" width="10" height="8" fill="${skin}"/>`
  h += `<circle cx="56" cy="29" r="5" fill="${skin}" stroke="${OUT}" stroke-width="2"/><circle cx="94" cy="29" r="5" fill="${skin}" stroke="${OUT}" stroke-width="2"/>`
  h += `<circle cx="75" cy="28" r="19" fill="${skin}" stroke="${OUT}" stroke-width="2"/>`
  h += `<path d="M56 24 Q58 6 75 8 Q92 6 94 24 Q86 14 75 15 Q64 14 56 24 Z" fill="#7a4a24"/>`
  h += `<circle cx="68" cy="27" r="2.4" fill="${OUT}"/><circle cx="82" cy="27" r="2.4" fill="${OUT}"/>`
  h += `<path d="M75 30 L73 35 L77 35" stroke="${OUT}" stroke-width="1.5" fill="none"/>`
  h += `<path d="M68 39 Q75 47 82 39 Z" fill="#c0392b" stroke="${OUT}" stroke-width="1.5"/>`
  h += `<rect x="70.5" y="39" width="3" height="3" fill="#fff"/><rect x="76.5" y="39" width="3" height="3" fill="#fff"/>`
  return h
}

export function bodyPic(part: BodyPart): string {
  const [cx, cy, r] = PART_SPOT[part]
  const fromLeft = cx < 72
  const ax = fromLeft ? 4 : 146
  const tx = fromLeft ? cx - r - 3 : cx + r + 3
  const dir = fromLeft ? 1 : -1
  const mark =
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e53935" stroke-width="3"/>` +
    `<path d="M${ax} ${cy} L${tx} ${cy}" stroke="#e53935" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M${tx - dir * 7} ${cy - 5} L${tx} ${cy} L${tx - dir * 7} ${cy + 5}" stroke="#e53935" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  return `<svg viewBox="0 0 150 158" role="img" xmlns="http://www.w3.org/2000/svg">${bodyKid()}${mark}</svg>`
}

// ============================================================================
// MONSTER (Buch S. 13): Anzahl Augen, Ohren, Arme, Beine, Zaehne ... frei waehlbar
// ============================================================================

export interface MonsterSpec {
  color?: string
  eyes?: number
  ears?: number
  noses?: number
  teeth?: number
  arms?: number
  fingers?: number // Finger pro Hand
  legs?: number
}

function spread(n: number, from: number, to: number): number[] {
  if (n <= 0) return []
  if (n === 1) return [(from + to) / 2]
  return Array.from({ length: n }, (_, i) => from + ((to - from) * i) / (n - 1))
}

export function monsterPic({ color = '#8bd17c', eyes = 2, ears = 2, noses = 1, teeth = 2, arms = 2, fingers = 3, legs = 2 }: MonsterSpec): string {
  let h = ''
  const cx = 75
  // Beine
  spread(legs, cx - 22, cx + 22).forEach((x) => {
    h += `<rect x="${x - 5}" y="96" width="10" height="26" rx="4" fill="${color}" stroke="${OUT}" stroke-width="2"/>`
    h += `<ellipse cx="${x}" cy="123" rx="${legs > 3 ? 7 : 9}" ry="5" fill="${color}" stroke="${OUT}" stroke-width="2"/>`
  })
  // Arme mit Haenden und Fingern (abwechselnd links/rechts)
  for (let i = 0; i < arms; i++) {
    const left = i % 2 === 0
    const row = Math.floor(i / 2)
    const sy = 62 + row * 16
    const sx = left ? cx - 30 : cx + 30
    const hx = left ? 16 : 134
    const hy = sy + 12
    h += `<path d="M${sx} ${sy} Q${(sx + hx) / 2} ${sy - 8} ${hx} ${hy}" stroke="${OUT}" stroke-width="7" fill="none" stroke-linecap="round"/>`
    h += `<path d="M${sx} ${sy} Q${(sx + hx) / 2} ${sy - 8} ${hx} ${hy}" stroke="${color}" stroke-width="4" fill="none" stroke-linecap="round"/>`
    h += `<circle cx="${hx}" cy="${hy}" r="6" fill="${color}" stroke="${OUT}" stroke-width="2"/>`
    spread(fingers, -60, 60).forEach((deg) => {
      const base = left ? 180 : 0
      const a = ((base + (left ? -deg : deg)) * Math.PI) / 180
      const fx = hx + Math.cos(a) * 12
      const fy = hy + Math.sin(a) * 12
      h += `<path d="M${hx} ${hy} L${fx.toFixed(1)} ${fy.toFixed(1)}" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round"/>`
    })
  }
  // Ohren oben auf dem Kopf
  spread(ears, cx - 22, cx + 22).forEach((x) => {
    h += `<path d="M${x - 7} 34 L${x} 14 L${x + 7} 34 Z" fill="${color}" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/>`
    h += `<path d="M${x - 3} 31 L${x} 22 L${x + 3} 31 Z" fill="#ff9aa2"/>`
  })
  // Koerper
  h += `<ellipse cx="${cx}" cy="66" rx="32" ry="36" fill="${color}" stroke="${OUT}" stroke-width="2"/>`
  // Augen
  const er = eyes > 3 ? 5 : 7
  spread(eyes, cx - 18, cx + 18).forEach((x) => {
    h += `<circle cx="${x}" cy="52" r="${er}" fill="#fff" stroke="${OUT}" stroke-width="2"/><circle cx="${x}" cy="53" r="${er / 2.4}" fill="${OUT}"/>`
  })
  // Nasen
  spread(noses, cx - 10, cx + 10).forEach((x) => {
    h += `<ellipse cx="${x}" cy="66" rx="4" ry="3" fill="#ff7a59" stroke="${OUT}" stroke-width="1.5"/>`
  })
  // Mund mit Zaehnen
  h += `<path d="M${cx - 16} 77 Q${cx} 92 ${cx + 16} 77 Z" fill="#5a1f2b" stroke="${OUT}" stroke-width="2"/>`
  spread(teeth, cx - 10, cx + 10).forEach((x) => {
    h += `<path d="M${x - 3} 77.5 L${x} 84 L${x + 3} 77.5 Z" fill="#fff"/>`
  })
  return `<svg viewBox="0 0 150 132" role="img" xmlns="http://www.w3.org/2000/svg">${h}</svg>`
}

// ============================================================================
// WETTER (Buch S. 14): Bausteine frei kombinierbar
// ============================================================================

export type WeatherKind = 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'foggy' | 'stormy' | 'windy' | 'frosty' | 'hot' | 'warm' | 'cold'

function cloud(x: number, y: number, fill: string, s = 1): string {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" stroke="${OUT}" stroke-width="2"><path d="M-26 10 Q-34 10 -34 2 Q-34 -8 -22 -8 Q-20 -20 -6 -20 Q8 -22 12 -10 Q26 -12 28 0 Q32 10 22 10 Z"/></g>`
}

export function weatherPic(kinds: WeatherKind[]): string {
  const k = new Set(kinds)
  const temp = k.has('hot') ? 'hot' : k.has('warm') ? 'warm' : k.has('cold') ? 'cold' : null
  const sky = k.has('stormy') ? '#9aa3b5' : k.has('foggy') ? '#d9dde3' : k.has('frosty') || k.has('snowy') ? '#dbeeff' : '#bfe6ff'
  let h = `<rect x="0" y="0" width="150" height="110" fill="${sky}"/>`
  h += `<rect x="0" y="92" width="150" height="18" fill="${k.has('snowy') || k.has('frosty') ? '#ffffff' : '#8fd17c'}"/>`
  if (k.has('sunny')) {
    h += `<g stroke="#f5a300" stroke-width="3" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315]
      .map((d) => {
        const a = (d * Math.PI) / 180
        return `<path d="M${(28 + Math.cos(a) * 17).toFixed(1)} ${(28 + Math.sin(a) * 17).toFixed(1)} L${(28 + Math.cos(a) * 24).toFixed(1)} ${(28 + Math.sin(a) * 24).toFixed(1)}"/>`
      })
      .join('')}</g><circle cx="28" cy="28" r="13" fill="#ffd23f" stroke="${OUT}" stroke-width="2"/>`
  }
  if (k.has('stormy')) {
    h += cloud(70, 34, '#6b7280', 1.2)
    h += `<path d="M70 46 L62 64 L70 64 L64 82 L80 58 L72 58 L78 46 Z" fill="#ffd23f" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/>`
  }
  if (k.has('cloudy') || k.has('rainy') || k.has('snowy')) {
    h += cloud(k.has('stormy') ? 112 : 72, k.has('stormy') ? 22 : 32, k.has('rainy') ? '#b8c0cc' : '#ffffff', 1)
  }
  const cx = k.has('stormy') ? 112 : 72
  if (k.has('rainy')) {
    h += [-20, -8, 4, 16].map((d, i) => `<path d="M${cx + d} ${50 + (i % 2) * 8} q-2 6 0 8 q2 -2 0 -8 Z" fill="#4a90e2" stroke="#2f5bb7" stroke-width="1.5"/>`).join('')
    h += [-14, 10].map((d) => `<path d="M${cx + d} ${70} q-2 6 0 8 q2 -2 0 -8 Z" fill="#4a90e2" stroke="#2f5bb7" stroke-width="1.5"/>`).join('')
  }
  if (k.has('snowy')) {
    h += [[-20, 54], [-4, 62], [12, 52], [24, 68], [-14, 76], [6, 80]]
      .map(([dx, y]) => `<text x="${cx + dx}" y="${y}" font-size="12" text-anchor="middle" fill="#4a90e2">❄</text>`)
      .join('')
  }
  if (k.has('windy')) {
    h += `<g stroke="${OUT}" stroke-width="2.5" fill="none" stroke-linecap="round">
      <path d="M20 62 H70 q10 0 10 -8 q0 -7 -7 -7"/>
      <path d="M10 74 H88 q9 0 9 7 q0 7 -8 7"/>
      <path d="M30 86 H62"/></g>`
  }
  if (k.has('foggy')) {
    h += `<g stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity=".9">
      <path d="M10 56 H100"/><path d="M30 70 H140"/><path d="M6 84 H110"/></g>`
  }
  if (k.has('frosty')) {
    // Eiszapfen oben + Frost am Boden
    h += [8, 20, 34, 48, 100, 114, 128, 142]
      .map((x, i) => `<path d="M${x - 4} 0 L${x} ${10 + (i % 3) * 5} L${x + 4} 0 Z" fill="#cfe9ff" stroke="#4a90e2" stroke-width="1.2"/>`)
      .join('')
    h += `<text x="20" y="104" font-size="11" fill="#4a90e2">❄</text><text x="58" y="106" font-size="9" fill="#4a90e2">❄</text>`
  }
  if (temp) {
    const level = temp === 'hot' ? 66 : temp === 'warm' ? 46 : 18
    const col = temp === 'hot' ? '#e53935' : temp === 'warm' ? '#fb8c00' : '#2f7de1'
    const x = 132
    h += `<rect x="${x - 6}" y="16" width="12" height="70" rx="6" fill="#fff" stroke="${OUT}" stroke-width="2"/>`
    h += `<rect x="${x - 3}" y="${86 - level}" width="6" height="${level}" fill="${col}"/>`
    h += `<circle cx="${x}" cy="90" r="9" fill="${col}" stroke="${OUT}" stroke-width="2"/>`
    h += [30, 45, 60, 75].map((y) => `<path d="M${x + 6} ${y} h4" stroke="${OUT}" stroke-width="1.5"/>`).join('')
  }
  return `<svg viewBox="0 0 150 110" role="img" xmlns="http://www.w3.org/2000/svg">${h}</svg>`
}
