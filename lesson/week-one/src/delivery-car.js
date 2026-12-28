import { paints, part, photo, circle, shadow, pin, corrugated, kraft } from './build-art.js'

const body = 'M96 99L110 54H300L312 99V172H96Z'
const windowPane = 'M329 43H397L425 99H329Z'
const frame = `<path d="${windowPane}" fill="#7caec2" fill-opacity=".42" stroke="#5087a1" stroke-width="9"/>
  <path d="${windowPane}" fill="none" stroke="url(#mTape)" stroke-width="6"/>
  <path d="M333 48H354L381 94H361ZM360 48H369L396 94H387Z" fill="#e4f6ff" opacity=".46"/>
  <path d="M325 49l9 -8m83 54l10 9" stroke="#abd7eb" stroke-width="6"/>`

// The same handmade truck crosses the bridge in the next mission.
function truck(row) {
  const install = (id, shape, art, copy) => (row ? part(row, id, shape, art, copy) : art)
  const wheel = (x, copy) => `<g transform="translate(${x} 195)">
    ${shadow(4, 43, 55, 7)}
    <path d="M-17 -13H17L11 8H-11Z" fill="#584637" stroke="#4d3420" stroke-width="2"/>
    ${install(
      1,
      circle(0, 0, 44),
      `
      <circle cx="3" cy="1" r="43" fill="#301209" opacity=".52"/>
      <g class="${row ? 'mCap' : 'mBridgeWheel'}">
        ${photo(1, -46, -46, 92, 92)}
        <path d="M-29 0a29 29 0 0 1 13 -24" stroke="#ffc1ae" stroke-opacity=".6" stroke-width="2.5" fill="none"/>
        <circle r="14" fill="#681b10" opacity=".33"/>
      </g>${pin(0, 0, 10)}`,
      copy
    )}
  </g>`
  return `${shadow(310, 235, 241, 17, 0.7)}
    <g class="mCoach">
      ${photo('cab', 302, 23, 202, 154)}
      ${install(3, windowPane, frame)}
      ${install(0, body, photo(0, 94, 52, 220, 122))}
      ${kraft(87, 170, 432, 19)}
      ${corrugated(87, 176, 432, 13)}
      <path d="M87 171H519" stroke="#f3ce9c" stroke-width="2"/>
      <path d="M88 187H519" stroke="#562c16" stroke-width="3" opacity=".65"/>
      ${pin(105, 179, 4)}${pin(500, 179, 4)}
    </g>
    ${wheel(185, 0)}${wheel(424, 1)}`
}

export function deliveryCar(row) {
  return `<div class="mRide"><svg viewBox="0 0 620 260" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">
    ${paints}${truck(row)}
  </svg></div>`
}

export function crossingCar() {
  return `<g class="mCrossing"><g transform="translate(-14 68.64) scale(.24)">${truck()}</g></g>`
}
