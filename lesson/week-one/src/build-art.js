import { site } from './matching.js'

// Bounds in the two transparent photo sheets. Keep the original aspect on
// the cards. On the model a sheet can be cut, or a tube shortened, to fit.
const supplies = [
  [12, 86, 292, 171],
  [337, 18, 271, 290],
  [767, 13, 37, 298],
  [957, 24, 271, 286],
  [6, 393, 304, 168],
  [441, 327, 60, 294],
  [634, 336, 296, 281],
  [1048, 320, 92, 301],
  [96, 637, 120, 299],
  [344, 648, 249, 285],
  [621, 662, 307, 260],
  [962, 653, 281, 272],
  [74, 951, 166, 293],
  [322, 959, 274, 280],
  [618, 988, 314, 223],
  [961, 961, 273, 269],
]
const props = {
  basket: [29, 18, 370, 383],
  kitten: [453, 13, 302, 388],
  bear: [865, 13, 342, 390],
  egg: [60, 451, 287, 377],
  bird: [400, 438, 407, 352],
  bunny: [895, 419, 297, 417],
  paper: [23, 865, 364, 365],
  blocks: [437, 861, 374, 369],
  cab: [872, 864, 362, 357],
}

const textures = {
  kraft: [23, 160, 266, 89],
  flute: [12, 541, 290, 18],
  adhesive: [1057, 37, 73, 35],
  barrel: [78, 1020, 156, 180],
  tower: [74, 1024, 166, 220],
  pink: [970, 1014, 240, 190],
}

// Paint a single bounded rectangle for each cutout. A clipped copy of the
// full sheet would give even a single wheel the bounds of all 16 objects.
// A small gutter keeps the next tile outside the painted rectangle at
// fractional scales, including when a child rotates a phone.
export const cutouts = Object.entries({ ...supplies, ...textures, ...props })
  .map(
    ([name, [x, y, w, h]]) =>
      `<pattern id="mPhoto${name}" x="-.05" y="-.05" width="1.1" height="1.1" viewBox="${x - 0.05 * w} ${y - 0.05 * h} ${1.1 * w} ${1.1 * h}" preserveAspectRatio="none">
    <use href="#${props[name] ? 'mProps' : 'mSupplies'}"/>
  </pattern>`
  )
  .join('')

export function photo(id, x, y, width, height) {
  return `<rect x="${x}" y="${y}" width="${width}" height="${height}" fill="url(#mPhoto${id})"/>`
}

export function sample(id, carrying = false) {
  // The reel stays in the tray. Pull one strip off each time.
  if (id === 3 && carrying)
    return `<svg class="mSample" viewBox="0 0 100 100" aria-hidden="true">
    <g transform="rotate(24 50 50)">
      <path d="M29 6l7 2 5 -3 6 2 8 -3 4 2 6 -1 6 2V94l-6 -2 -5 3 -7 -1 -8 2 -6 -3 -6 2 -4 -1Z"
        fill="url(#mPhotoadhesive)" stroke="#528ab0" stroke-width=".8"/>
      <path d="M33 11V90M35 68L67 56" stroke="white" stroke-opacity=".56" stroke-width="2"/>
    </g>
  </svg>`
  const [, , w, h] = supplies[id]
  const scale = 90 / Math.max(w, h)
  const width = w * scale,
    height = h * scale
  // Long, thin items are easier to recognize and pick up at a slight angle.
  const tilt = [2, 5, 7].includes(id) ? 28 : 0
  return `<svg class="mSample" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(${tilt} 50 50)">
    ${photo(id, (100 - width) / 2, (100 - height) / 2, width, height)}
  </g></svg>`
}

export function setting(code) {
  const garden = ['L01', 'L04', 'L06'].includes(code)
  const pond = ['L03', 'L10'].includes(code)
  const top = pond ? 686 : garden ? 345 : 3
  return `<svg class="mSetting" aria-hidden="true" viewBox="0 ${top} 1536 334" preserveAspectRatio="none" overflow="hidden"><use href="#mSettings"/></svg>`
}

export function part(row, id, outline, finished, copy = 0, footprint = outline) {
  const key = site(id, copy)
  if (row.includes(key))
    return `<g data-site="${key}" data-fitted="${id}" data-footprint="${footprint}">${finished}</g>`
  // Hollow parts show their rim at rest and the full drop outline on pickup.
  // Keeping the latter in d also gives the example hand the correct centre.
  const hollow = footprint !== outline
  const body = hollow ? ` data-footprint="${footprint}"` : ''
  const rim = hollow ? `<path class="mRim" d="${footprint}" fill-rule="evenodd"/>` : ''
  return `<path class="mTrace" data-site="${key}" data-outline="${id}" d="${outline}"${body} fill-rule="evenodd"/>${rim}`
}

export const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('')
export const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
export const clip = (
  id,
  d,
  inside
) => `<defs><clipPath id="${id}"><path d="${d}" clip-rule="evenodd"/></clipPath></defs>
  <g clip-path="url(#${id})">${inside}</g>`
export const shadow = (x, y, rx, ry, alpha = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#mContact)" opacity="${alpha}"/>`
export const ball = (x, y, r) => photo(13, x - r, y - r, 2 * r, 2 * r)

// The cut edges, paper fibres and folded surfaces are real parts of the
// material photographs. Using them again keeps joins and folds legible.
export const kraft = (x, y, w, h) => photo('kraft', x, y, w, h)
export const corrugated = (x, y, w, h) => photo('flute', x, y, w, h)
export const stick = (x, y, w, h) => photo(5, x, y, w, h)
export const horizontalStick = (x, y, w, h) =>
  `<g transform="translate(${x} ${y + h}) rotate(-90)">${stick(0, 0, h, w)}</g>`

export const paints = `<defs>
  <radialGradient id="mContact">
    <stop stop-color="#311603" stop-opacity=".53"/><stop offset=".56" stop-color="#522708" stop-opacity=".29"/>
    <stop offset="1" stop-color="#713914" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="mSteel" cx=".3" cy=".25" r=".8">
    <stop stop-color="#fffffd"/><stop offset=".27" stop-color="#d9d6ce"/><stop offset=".6" stop-color="#716f66"/><stop offset=".82" stop-color="#aaa79f"/><stop offset="1" stop-color="#50493e"/>
  </radialGradient>
  <linearGradient id="mTape" x2="0" y2="1">
    <stop stop-color="#498eb3"/><stop offset=".12" stop-color="#92c6e1"/><stop offset=".3" stop-color="#b9dff1"/>
    <stop offset=".45" stop-color="#99cce5"/><stop offset=".85" stop-color="#67a4c4"/><stop offset="1" stop-color="#477698"/>
  </linearGradient>
  <linearGradient id="mFold" x2=".93" y2=".32">
    <stop stop-color="white" stop-opacity=".22"/><stop offset=".44" stop-color="white" stop-opacity=".02"/>
    <stop offset=".53" stop-color="#492305" stop-opacity=".16"/><stop offset="1" stop-color="#432208" stop-opacity=".06"/>
  </linearGradient>
  <linearGradient id="mShade" x2="0" y2="1">
    <stop stop-color="#401900" stop-opacity=".38"/><stop offset=".3" stop-color="#401900" stop-opacity=".11"/>
    <stop offset="1" stop-color="#401900" stop-opacity="0"/>
  </linearGradient>
</defs>`

export function tape(x, y, w, h) {
  return `<g transform="translate(${x} ${y})">
    <rect x="1" y="2" width="${w}" height="${h}" rx="3" fill="#291b12" opacity=".35"/>
    ${photo('adhesive', 0, 0, w, h)}
    <rect width="${w}" height="${h}" rx="3" fill="url(#mTape)" opacity=".56"/>
    <path d="M1 ${h * 0.69}l${w - 2} -5v5L1 ${h * 0.69 + 6}Z" fill="#386389" opacity=".15"/>
    <path d="M2 ${h * 0.69}l${w - 4} -5M4 3v${h - 6}" fill="none" stroke="#fff" stroke-opacity=".53" stroke-width="1.3"/>
  </g>`
}

export function pin(x, y, r) {
  return `<g transform="translate(${x} ${y})">
    <circle cx=".8" cy="1.4" r="${r + 0.7}" fill="#311b0d" opacity=".53"/>
    <circle r="${r}" fill="url(#mSteel)"/>
    <path d="M${-r * 0.6} ${r * 0.21}l${r * 1.2} ${-r * 0.42}" stroke="#392d1d" stroke-width="${r * 0.22}"/>
  </g>`
}
