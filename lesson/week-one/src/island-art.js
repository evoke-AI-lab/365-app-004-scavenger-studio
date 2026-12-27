import { photo, shadow, pin, kraft, corrugated, horizontalStick, repeat, sample } from './build-art.js'

export const rect = (x, y, w, h) => `M${x} ${y}h${w}v${h}h-${w}Z`
export const move = (x, y) => `translate(${x} ${y})`
export const line = (x, y, ex, ey, c, w = 3) =>
  `<path d="M${x} ${y}L${ex} ${ey}" stroke="${c}" stroke-width="${w}" fill="none"/>`
export const box = (x, y, w, h, fill, rx = 3) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${rx}"/>`
export const dot = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
export const beam = (x, y, w, h = 22) =>
  kraft(x, y, w, h) + corrugated(x, y + h * 0.3, w, h * 0.62) + line(x, y + 1, x + w, y + 1, '#f4dfba', 2)
export const plank = (x, y, w, h) =>
  horizontalStick(x, y, w, h) + pin(x + 12, y + h / 2, 4) + pin(x + w - 12, y + h / 2, 4)
export const pip = (n, x, y, step = 14, c = '#fff7d0') =>
  repeat(n, (i) => dot(x + step * (i - (n - 1) / 2), y, 4.5, c))
export const fix = (x, y) => dot(x, y, 9, '#85613e') + pin(x, y, 7)
export const platform = (x, y, w) =>
  `${shadow(x + w / 2, 323, w * 0.65, 11)}${kraft(x, y, w, 324 - y)}${corrugated(x, y + 4, w, 13)}${line(x, y, x + w, y, '#f8e2b7', 3)}`
export const floorArt = beam(-470, 320, 1650, 48) + line(-450, 322, 1100, 322, '#e7c088', 4)
export const zone = (
  x,
  y,
  w,
  h = 14
) => `${box(x - w / 2, y, w, h, '#166e4f', 6)}${box(x - w / 2 + 3, y + 3, w - 6, h - 6, '#9bf575', 4)}
  <path d="M${x - 9} ${y + h + 14}l9 9 9 -9Z" fill="#0b7053" stroke="#fffee2" stroke-width="2"/>`
export const gauge = (x, y, w) =>
  `<path d="M${x} ${y}h${w}" stroke="#fffcd8" stroke-width="16"/><path d="M${x} ${y}h${w}" stroke="#00865e" stroke-width="8" stroke-dasharray="12 9"/>`
export const arrow = (x, y, rotate = 0) =>
  `<g transform="${move(x, y)} rotate(${rotate})"><path d="M-17 0H17L5 -13M17 0L5 13" stroke="#fffdf0" stroke-width="14" fill="none"/><path d="M-17 0H17L5 -13M17 0L5 13" stroke="#0f7d66" stroke-width="7" fill="none"/></g>`

// A changeable part has one physical socket. No candidate can be used
// until the fixed pieces are in place. Once tested, keep the last choice
// visible under the outline so children can replace it in a single drag.
export function socket(ctx, d, art) {
  const { id, ready, level } = ctx
  if (!ready) return `<path d="${d}" fill="#fff8dc" opacity=".26"/>`
  const placed = id == null ? '' : `<g data-option="${id}">${art}</g>`
  return `${placed}<path class="mTrace mSocket ${id == null ? '' : 'mSwap'}" data-site="choice" data-outline="choice" data-accept="${level.choices.join(' ')}" d="${d}" fill-rule="evenodd"/>`
}
export function weight(n, x, y, scale = 1) {
  // Equal brass plates. Their markings also distinguish loads without colour.
  const w = 48 + 7 * n
  return `<g transform="${move(x, y)} scale(${scale})">
    ${shadow(0, 1, w * 0.62, 7)}
    <path d="M-8 -30v-12q0 -8 8 -8t8 8v12" stroke="#734c21" fill="none" stroke-width="5"/>
    ${box(-w / 2, -38, w, 38, 'url(#mBrass)', 8)}
    ${line(-w / 2 + 5, -32, w / 2 - 5, -32, '#fff2b1', 2)}
    ${line(-w / 2 + 4, -5, w / 2 - 4, -5, '#70421f', 2)}
    ${pip(n, 0, -18, 14, '#59350c')}
  </g>`
}
export function cargo(n, x, y) {
  return `<g transform="${move(x, y)}">${photo('blocks', -39, -77, 78, 79)}${box(-30, -25, 60, 23, '#1e584c', 6)}${pip(n, 0, -13)}</g>`
}
export function sailShape(n) {
  const w = 53 + n * 27,
    h = 76 + n * 24
  return { w, h, shape: `M0 0V-${h}Q${w * 0.85} -${h * 0.74} ${w} 0Z` }
}
export function sailCloth(n) {
  const { w, h, shape } = sailShape(n)
  return `<g><path d="${shape}" fill="${['', '#4077a4', '#e88e28', '#be4c41'][n]}"/>
    <path d="${shape}" fill="url(#mFold)" stroke="#fff3d0" stroke-width="3"/>
    <path d="M6 -8L6 -${h - 16}M8 -10H${w - 12}" stroke="#fffbd8" stroke-dasharray="4 4" stroke-width="2" fill="none"/>
    ${pip(n, w * 0.34, -h * 0.32)}</g>`
}
export function cushion(id, x, y, w, h) {
  const layers = id - 22
  return `<g transform="${move(x, y)}">
    ${box(0, 2, w, h, '#522b1e', 7)}
    ${box(0, 0, w, h - 2, ['#668e93', '#dc7340', '#156957'][layers - 1], 7)}
    ${line(6, 4, w - 6, 4, '#fffee3', 3)}${pip(layers, w / 2, h / 2 + 2)}
    ${box(1, 0, w - 2, h, 'url(#mFold)', 6)}
  </g>`
}
export function projectile(id, x, y, r) {
  const tile = id === 16 ? 'paper' : id
  return photo(tile, x - r - 1, y - r - 1, r * 2 + 2, r * 2 + 2)
}
export function optionSample(id, carrying = false) {
  if (id < 16) return sample(id, carrying)
  if (id === 26)
    return `<svg class="mSample" viewBox="0 0 100 100" aria-hidden="true" fill="none">
    <g transform="rotate(-27 50 50)"><ellipse cx="50" cy="52" rx="42" ry="22" stroke="#9b5019" stroke-width="9"/>
    <ellipse cx="50" cy="49" rx="42" ry="22" stroke="#f5a625" stroke-width="7"/>
    <ellipse cx="50" cy="47" rx="42" ry="22" stroke="#ffda71" stroke-width="2"/></g></svg>`
  const art =
    id === 16
      ? projectile(16, 50, 50, 44)
      : id < 20
        ? weight(id - 16, 50, 80, 1.19)
        : id < 23
          ? sailCloth(id - 19)
          : cushion(id, 4, 30, 92, 40)
  const scale = id >= 20 && id <= 22 ? ' transform="translate(8 91) scale(.58)"' : ''
  return `<svg class="mSample" viewBox="0 0 100 100" aria-hidden="true"><g${scale}>${art}</g></svg>`
}
export const labPaint = `<defs>
  <linearGradient id="mBrass"><stop stop-color="#855120"/><stop offset=".16" stop-color="#eab353"/><stop offset=".37" stop-color="#ffe7a1"/><stop offset=".76" stop-color="#e6a54c"/><stop offset="1" stop-color="#8f5425"/></linearGradient>
  <linearGradient id="mRainBlue" x2="0" y2="1"><stop stop-color="#90edff"/><stop offset="1" stop-color="#1787bb"/></linearGradient>
</defs>`
export function roller(x, y, copy) {
  return `<g transform="${move(x, y)}">
    ${shadow(0, 23, 32, 6)}
    ${copy}${pin(0, 0, 6)}
  </g>`
}
export function tyre() {
  return `<g class="mLabWheel">${photo(1, -25, -25, 50, 50)}${line(1, 0, 2, -16, '#fda78d', 3)}</g>`
}
export function littleTruck(load = 1) {
  return `${photo('cab', -4, -99, 86, 76)}${cargo(load, -41, -32)}${beam(-82, -34, 167, 12)}
    ${roller(-45, -21, tyre())}${roller(47, -21, tyre())}`
}
// A hanging pan or a cup viewed from the side.
export function pan(x, y, w, h) {
  return `<g transform="${move(x, y)}">${photo(9, -w / 2, 0, w, h)}
   <ellipse rx="${w * 0.47}" ry="6" cy="${h * 0.09}" fill="#634027" stroke="#ffefd4" stroke-width="3"/></g>`
}
