import {
  part,
  repeat,
  photo,
  circle,
  clip,
  ball,
  shadow,
  tape,
  pin,
  stick,
  horizontalStick,
  kraft,
  corrugated,
} from './build-art.js'
import { site } from './matching.js'
import { capX, capRadius, incline, ramp as track, rollAt, rollTime } from './build-motion.js'

export function parcel(row) {
  const box = part(row, 0, 'M136 161L149 140H387L401 161V198H136Z', photo(0, 125, 134, 286, 80))
  const cushion =
    'M185 151Q154 123 173 90L215 95L222 116Q268 125 312 116L319 95L363 90Q382 123 351 151Q268 168 185 151Z'
  const towel = part(
    row,
    10,
    'M185 151Q154 123 173 90H363Q382 123 351 151Q268 168 185 151Z',
    clip('mNest', cushion, photo(10, 161, 81, 213, 82)),
    0,
    cushion
  )
  // One length of cotton cord ties under the box and loops over the top.
  const loop = 'M126 216V144L213 44H323L411 144V216H126Z'
  const outside = 'M116 225V140L209 34H327L420 140V225Z'
  const wrap = part(
    row,
    6,
    outside,
    `<defs><pattern id="mTwine" patternUnits="userSpaceOnUse" width="48" height="48" viewBox="708 406 126 126">
      <use href="#mSupplies"/>
    </pattern></defs>
    <g fill="none">
    <path d="${loop}" transform="translate(2 2)" stroke="#2b1609" stroke-width="15" opacity=".4"/>
    <path d="${loop}" stroke="#182656" stroke-width="14"/>
    <path d="${loop}" stroke="url(#mTwine)" stroke-width="13"/>
    <path d="${loop}" transform="translate(-2 -3)" stroke="#d3e2ff" opacity=".25" stroke-width="3"/>
  </g>
  ${horizontalStick(202, 32, 132, 23)}
  <path d="M216 35L221 53M224 34L229 53M316 34L311 53M324 35L319 53"
    stroke="url(#mTwine)" stroke-width="7"/>
  <path d="M268 -62V44" stroke="#70502c" stroke-width="6"/>
  <path d="M267 -62V44" stroke="#edd5a6" stroke-width="3.5" stroke-dasharray="3 2"/>
  ${pin(268, 44, 6)}`,
    0,
    outside + 'M134 206V148L217 54H319L402 148V206Z'
  )
  return `${shadow(526, 228, 95, 15)}
    <g class="mReceiver">${photo('kitten', 456, 48, 145, 184)}</g>
    <g class="mParcelShadow">${shadow(269, 224, 181, 16)}</g>
    <g class="mParcel">
      ${box}${photo('egg', 227, 54, 82, 110)}${towel}${wrap}
    </g>`
}

export function shaker(row) {
  const fitted = row.includes(site(12))
  const body = 'M-190 -66H190V66H-190Z'
  const tube = part(
    row,
    12,
    body,
    `
    <g transform="translate(-210 68) rotate(-90)">${photo('barrel', 0, 0, 136, 420)}</g>
    <defs><linearGradient id="mInsideTube" x2="0" y2="1">
      <stop stop-color="#331d0f"/><stop offset=".45" stop-color="#724d32"/><stop offset="1" stop-color="#b78d65"/>
    </linearGradient></defs>
    <rect x="-174" y="-39" width="348" height="81" rx="36" fill="#d8b389"/>
    <rect x="-174" y="-39" width="348" height="79" rx="36" fill="url(#mInsideTube)" stroke="#745131" stroke-width="1.8"/>`,
    0,
    body + 'M-132 -37H132a32 32 0 0 1 32 32V10a32 32 0 0 1 -32 32H-132a32 32 0 0 1 -32 -32V-5a32 32 0 0 1 32 -32Z'
  )
  const caps = repeat(4, (i) => {
    return `<g transform="translate(${capX(i)} 11)">
      ${part(
        row,
        1,
        circle(0, 0, capRadius),
        `<g class="mRollingCaps">${shadow(0, 28, 34, 5)}
        <g class="mRollingTop">${photo(1, -29, -29, 58, 58)}
          <path d="M-18 -6Q-15 -16 -5 -19" fill="none" stroke="#ffe8b5" stroke-width="2.5" opacity=".7"/>
        </g></g>`,
        i
      )}
    </g>`
  })
  const seals = repeat(2, (i) => {
    const x = i ? 190 : -234
    return part(row, 3, `M${x} -69h44v138h-44Z`, tape(x, -69, 44, 138), i)
  })
  // The open target highlights over the caps. Once fitted the caps ride
  // between the inside of the tube and the reflection on its window.
  return `${shadow(310, 246, 181, 11)}
    ${kraft(285, 120, 50, 121)}${pin(310, 222, 6)}
    ${horizontalStick(211, 232, 198, 17)}
    <g transform="translate(310 130) scale(1.12)"><g class="mShaker">
      ${fitted ? tube : ''}
      ${caps}
      ${
        fitted
          ? `<path fill="white" opacity=".18" d="M-158 -24Q-151 -34 -131 -34H138Q159 -33 164 -17L-166 -5Z"/>
        <path d="M-143 -33H139" stroke="#fff" stroke-width="2.5" opacity=".54"/>`
          : tube
      }
      ${seals}
    </g></g>`
}

export function ramp(row, ready) {
  const { x, y, end, flat, radius, lip } = track
  const length = Math.hypot(end - x, flat - y)
  const ballAt = rollAt(ready ? rollTime.end : 0)
  const slope = part(
    row,
    4,
    `M${x} ${y}L${end} ${flat}l-8 22L92 92Z`,
    `
    <g transform="translate(${x} ${y}) rotate(${incline})">
      ${kraft(0, 0, length, 24)}
      ${corrugated(0, 8, length, 15)}
      <path d="M0 0H${length}" stroke="#f7d7a8" stroke-width="2"/>
    </g>`
  )
  const cloth = part(row, 10, 'M344 158H449Q459 158 459 173V204H334V182Z', photo(10, 333, 155, 129, 52))
  const box = part(
    row,
    0,
    'M459 176L471 146H591L604 176V231H459Z',
    `
    ${photo(0, 457, 144, 149, 90)}
    <ellipse cx="530" cy="${flat}" rx="${530 - lip}" ry="11" fill="#462817"/>
    <path d="M466 174H598" stroke="#fee1b6" stroke-width="2"/>`
  )
  return `${shadow(185, 223, 190, 12)}${shadow(533, 233, 90, 9)}
    ${kraft(52, 70, 39, 143)}${kraft(282, 150, 37, 62)}
    ${horizontalStick(29, 202, 436, 26)}
    <g transform="translate(${x} ${y}) rotate(${incline})">
      ${kraft(-74, 0, 74, 24)}${corrugated(-74, 8, 74, 15)}
      <path d="M-74 0H0" stroke="#f7d7a8" stroke-width="2"/>
    </g>
    ${stick(16, 16, 24, 60)}
    ${pin(67, 68, 5)}${pin(73, 213, 5)}${pin(301, 213, 5)}
    ${slope}${cloth}${box}
    <g class="mBallGate">${stick(98, -33, 12, 85)}</g>
    <g class="mRollingBall" transform="translate(${ballAt.x} ${ballAt.y})">
      ${ball(0, 0, radius + 1.3)}
    </g>
    ${
      row.includes(site(0))
        ? `${kraft(460, 176, 143, 55)}
      <path d="M461 176H602" stroke="#f0d3ae" stroke-width="3"/>`
        : ''
    }
    <g class="mGoalBurst" stroke="#db8e1e" stroke-width="5">
      <path d="M491 118L472 98M530 103V78M568 118L588 98"/>
    </g>`
}

function curtains() {
  return `<defs>
    <linearGradient id="mVelvet">
      <stop stop-color="#78111c"/><stop offset=".22" stop-color="#9a1522"/><stop offset=".52" stop-color="#dd4546"/>
      <stop offset=".7" stop-color="#af2431"/><stop offset="1" stop-color="#510611"/>
    </linearGradient>
  </defs>
  ${repeat(
    2,
    (i) => `<g transform="translate(${i ? 475 : 145} 0) scale(${i ? -1 : 1} 1)">
    <g class="mCurtain">
      ${repeat(6, (k) => `<rect x="${k * 28}" y="55" width="29" height="147" rx="4" fill="url(#mVelvet)"/>`)}
      <path d="M0 187H168M0 192H168" stroke="#e3b563" stroke-width="2"/>
    </g>
  </g>`
  )}`
}

export function theatre(row, ready) {
  const framed = row.includes(site(0))
  const stage = 'M104 46L128 20H492L516 46V235H104ZM145 66V198H475V66Z'
  const frame = part(
    row,
    0,
    'M104 207V46L128 20H492L516 46V207Z',
    `
    ${clip('mStageFrame', stage, kraft(104, 20, 412, 216))}
    <path d="M104 46L128 20H492L516 46Z" fill="#ffe7c4" opacity=".47"/>
    <ellipse cx="310" cy="33" rx="88" ry="8" fill="#412513"/>
    <path d="M105 46H515" stroke="#f9dfb2" stroke-width="2"/>
    <path d="M145 66V198H475" fill="none" stroke="#7a512e" stroke-width="3"/>`,
    0,
    'M104 207V46L128 20H492L516 46V207H475V53H145V207Z'
  )
  // Leave the handles clear of the backdrop even on a small phone.
  const set = part(
    row,
    15,
    'M260 84H360V198H260Z',
    `
    ${photo('pink', 137, 62, 347, 144)}
    <path d="M145 64H475V174H145Z" fill="url(#mShade)"/>
    <path d="M145 155Q241 118 310 166Q415 123 475 145V198H145Z" fill="#701139" opacity=".24"/>`
  )
  const players = repeat(
    2,
    (i) => `<g transform="translate(${i ? 397 : 223} 122)"><g class="mPuppet${i}">
    ${part(row, 5, 'M-16 30H16V78H-16Z', stick(-17, 9, 34, 112), i)}
    ${i ? photo('bunny', -33, -58, 66, 92) : photo('kitten', -35, -55, 70, 90)}
  </g></g>`
  )
  // Keep the green centre visible even after the backdrop is in place.
  return `${shadow(310, 235, 246, 13)}
    ${framed ? frame : ''}${set}
    ${horizontalStick(89, 195, 442, 42)}
    ${clip('mStage', 'M145 59H475V214H145Z', players + curtains())}
    <path d="M129 50H491V67Q446 91 401 67Q355 91 310 67Q265 91 219 67Q174 91 129 67Z"
      fill="url(#mVelvet)" stroke="#c69248" stroke-width="2"/>
    ${framed ? '' : frame}
    ${pin(223, 204, 7)}${pin(397, 204, 7)}
    ${horizontalStick(89, 211, 442, 26)}
    ${repeat(12, (i) => `<circle cx="${117 + 35 * i}" cy="224" r="5" fill="${ready ? '#fff7b6' : '#8a6b4e'}" stroke="#ad8047" stroke-width="2"/>`)}`
}
