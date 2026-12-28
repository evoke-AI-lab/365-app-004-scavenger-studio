import {
  part,
  repeat,
  photo,
  circle,
  clip,
  ball,
  shadow,
  pin,
  stick,
  horizontalStick,
  kraft,
  corrugated,
} from './build-art.js'
import { crossingCar } from './delivery-car.js'

export function picnic(row) {
  const basket = photo('basket', 70, 14, 359, 219)
  return `<g class="mPicnic">
    ${shadow(310, 249, 287, 12)}
    <g transform="translate(40 1) scale(.88)">
    ${photo('kitten', 422, 50, 148, 183)}
    ${basket}
    ${part(row, 9, 'M122 75Q121 61 161 61T200 75L191 144H132Z', photo(9, 121, 61, 80, 94))}
    ${part(row, 13, circle(349, 106, 45), ball(349, 106, 46))}
    ${part(row, 10, 'M205 145V68Q205 58 215 58H289Q301 58 301 70V145Z', photo(10, 203, 56, 100, 99))}
    ${clip('mFrontRim', 'M67 131Q240 163 432 131V238H67Z', basket)}
    </g>
    ${kraft(82, 202, 480, 24)}
    ${corrugated(82, 209, 480, 16)}
    ${repeat(
      2,
      (i) => `<g transform="translate(${i ? 482 : 155} 226)">
      <circle r="22" fill="#342313"/>
      <g class="mPicnicWheel">
        <circle r="18" fill="#be8d54"/>
        <circle r="15" fill="#efc083"/>
        <path d="M0 -16V16M-16 0H16" stroke="#916534" stroke-width="4"/>
      </g>
      ${pin(0, 0, 7)}
    </g>`
    )}
  </g>`
}

export function bridge(row) {
  const columns = repeat(2, (i) => {
    const x = 180 + 210 * i
    return `${shadow(x + 25, 217, 56, 6, 0.58)}
      ${part(
        row,
        12,
        `M${x} 153h49v62q-24 6 -49 0Z`,
        `
        ${photo(12, x - 1, 133, 51, 88)}
        <path d="M${x} 153h49v25h-49Z" fill="url(#mShade)"/>`,
        i
      )}`
  })
  const rails = repeat(2, (i) => {
    const x = 113 + 200 * i
    return part(
      row,
      5,
      `M${x + 11} 76h172a11 11 0 0 1 0 22h-172a11 11 0 0 1 0 -22Z`,
      `
      ${horizontalStick(x, 74, 194, 26)}
      ${pin(x + 15, 87, 3.8)}${pin(x + 179, 87, 3.8)}`,
      i
    )
  })
  const deck = part(
    row,
    4,
    'M98 126H522V154H98Z',
    `
    ${kraft(98, 126, 424, 28)}
    ${corrugated(98, 136, 424, 16)}
    <path d="M98 126H522" stroke="#f8d6af" stroke-width="2"/>`
  )
  return `${repeat(
    2,
    (i) => `<g transform="translate(${i ? 620 : 0} 0) scale(${i ? -1 : 1} 1)">
      ${shadow(16, 218, 159, 12)}
      ${kraft(-370, 127, 477, 92)}
      ${repeat(4, (n) => corrugated(-370, 131 + n * 22, 478, 19))}
      ${kraft(76, 127, 34, 91)}<path d="M76 127v91h34v-91Z" fill="url(#mFold)"/>
    </g>`
  )}
    ${columns}
    ${repeat(
      3,
      (i) => `<g transform="translate(${124 + i * 186} 0)">${kraft(-7, 80, 14, 47)}
      <path d="M-7 80h14v47h-14Z" fill="url(#mFold)"/></g>`
    )}
    ${rails}${deck}
    ${crossingCar()}`
}

export function shelter(row, ready) {
  const legs = repeat(2, (i) => {
    const x = 183 + i * 227
    return part(
      row,
      5,
      `M${x} 103h27v102h-27Z`,
      `
      ${stick(x - 2, 83, 31, 138)}
      <path d="M${x} 98h27v47h-27Z" fill="url(#mShade)"/>
      ${pin(x + 13, 114, 4)}`,
      i
    )
  })
  const canopy = 'M128 103L310 14L492 103Z'
  const roof = part(
    row,
    11,
    canopy,
    `
    ${clip('mFlysheet', canopy, photo(11, 112, -14, 400, 137))}
    <path d="M310 15L242 101H154Z" fill="#d6f2ff" opacity=".2"/>
    <path d="M310 15L331 101H466Z" fill="#041f51" opacity=".33"/>
    <path d="M136 100H484" stroke="#072953" stroke-width="5"/>
    <path d="M138 97H482L310 16Z" stroke="#bce1fc" stroke-opacity=".72" stroke-width="1.5" fill="none"/>
    ${pin(197, 95, 4)}${pin(423, 95, 4)}`
  )
  const sponge = part(row, 14, 'M145 205H475L481 215V238H139V215Z', photo(14, 137, 202, 346, 39))
  return `${shadow(310, 237, 207, 16)}
    ${legs}
    <g class="mTeddy">${photo('bear', 259, 94, 102, 119)}</g>
    ${roof}${sponge}
    ${
      ready
        ? `<g class="mRainfall">
      ${repeat(24, (i) => {
        const x = 14 + i * 26
        const fall = x < 129 || x > 491 ? 208 : 14 + Math.abs(x - 310) * 0.49
        return `<path class="mDrip" style="--fall:${fall}px;--wait:${(i * 117) % 460}ms" d="M${x} -16v12" stroke="#327d9d" stroke-width="2.7"/>`
      })}
      ${repeat(
        2,
        (i) => `<g transform="translate(${i ? 486 : 134} 105)">
        <path class="mRunoff" d="M0 0v19" stroke="#5aaed0" stroke-width="4"/>
        <path class="mSplash" d="M-11 93l-14 -13m28 6l6 -15m6 23l18 -11" stroke="#287399" stroke-width="3"/>
      </g>`
      )}
    </g>`
        : ''
    }
  `
}

export function tower(row) {
  const base = part(
    row,
    4,
    'M144 219L173 192H447L476 219V234H144Z',
    `
    ${clip('mPlatform', 'M144 219L173 192H447L476 219V234H144Z', kraft(144, 192, 332, 42))}
    ${corrugated(144, 219, 332, 15)}
    ${shadow(310, 207, 114, 13)}`
  )
  const tube = part(
    row,
    12,
    'M248 102H372V202Q310 221 248 202Z',
    `
    ${photo('tower', 245, 99, 130, 113)}
    <path d="M248 103H372V150H248Z" fill="url(#mShade)"/>`
  )
  const flagShape = 'M212 18L103 40L212 65Z'
  const flag = part(
    row,
    15,
    flagShape,
    `<g class="mFlag">
    ${clip('mPennant', flagShape, photo(15, 98, 5, 137, 66))}
    <path d="${flagShape}" fill="url(#mFold)"/>
    <path d="M106 40L210 21V29Z" fill="white" opacity=".21"/>
  </g>`
  )
  return `${shadow(310, 232, 204, 17)}
    ${base}${tube}
    ${stick(208, 10, 10, 96)}
    ${flag}
    ${clip(
      'mLookout',
      'M218 0H448V99H218Z',
      `
      <g class="mScout">
        ${photo('kitten', 265, 12, 89, 115)}
        ${stick(343, 47, 12, 65)}
        <g class="mScope"><g transform="translate(328 51) rotate(-10)">
          <rect width="62" height="11" y="-6" rx="2" fill="#55422e"/>
          ${kraft(19, -10, 73, 20)}
          <path d="M19 -10H92V10H19Z" fill="url(#mShade)"/>
          <path d="M20 -10V10M80 -10V10" stroke="#85612f" stroke-width="6"/>
          <ellipse cx="92" rx="5" ry="10" fill="#223c43" stroke="#ad8a57" stroke-width="2"/>
          <ellipse cx="91" cy="-4" rx="2" ry="4" fill="#8ec9d6"/>
        </g></g>${pin(349, 48, 5)}
      </g>`
    )}
    ${kraft(191, 94, 238, 24)}${corrugated(191, 103, 238, 14)}
    <g class="mBird">${photo('bird', 481, 18, 97, 85)}</g>`
}

// The raised crosspieces keep the two sealed floats parallel and carry
// the loaded deck between them. The far bottle is behind the deck.
function pontoon(row, rear) {
  const [x, y] = rear ? [202, 136] : [66, 217]
  const hull = `M${rear ? 102 : 13} 2H266Q293 2 309 21H342V49H309Q293 69 266 69H${rear ? 102 : 13}Q${rear ? 99 : 1} 69 ${rear ? 99 : 1} 36T${rear ? 102 : 13} 2Z`
  const bands = repeat(
    2,
    (i) => `<g transform="translate(${57 + i * 181} 0)">
    <path d="M-6 4Q-13 35 -6 67H6Q-1 34 6 4Z" fill="#315d69" opacity=".8"/>
    <path d="M-3 5Q-10 35 -3 66M3 5Q-5 35 3 66" stroke="#e4c488" stroke-width="4" fill="none"/>
  </g>`
  )
  return `<g transform="translate(${x} ${y})">
    ${shadow(163, 63, 190, 14, 0.56)}
    ${part(
      row,
      8,
      hull,
      `<g transform="translate(347 0) rotate(90)">
      ${photo(8, 0, 0, 72, 348)}
    </g>${bands}
    <path d="M0 54q44 -5 110 0t103 0t89 0L270 73H24Z" fill="#4babb7" opacity=".6"/>
    <path d="M-9 54q53 -5 119 0t103 0t97 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".91"/>`,
      rear ? 0 : 1
    )}
  </g>`
}
export function boat(row) {
  const upright = part(row, 2, 'M265 166V17H286V166Z', photo(2, 263, 14, 28, 165), 0)
  const boom = part(
    row,
    2,
    'M286 114H448V134H286Z',
    `
    <g transform="translate(276 137) rotate(-90)">${photo(2, 0, 0, 26, 174)}</g>
    ${pin(279, 124, 5)}`,
    1
  )
  const sailShape = 'M290 21Q405 48 437 112H290Z'
  const sail = part(
    row,
    11,
    sailShape,
    `<g class="mSail">
    ${clip('mSpinnaker', sailShape, photo(11, 278, 7, 168, 136))}
    <path d="M291 22Q340 90 402 111H292Z" fill="#061544" opacity=".24"/>
    <path d="M294 26V108H427" stroke="#aad5f1" stroke-width="2" stroke-dasharray="3 3" fill="none"/>
    <path d="M275 30L296 34M275 88L296 92M308 107L312 126M411 107L415 126" stroke="#dfcc9e" stroke-width="4"/>
  </g>`
  )
  return `<g class="mSailing">
    <g class="mBob">
      ${pontoon(row, true)}
      ${repeat(
        2,
        (i) => `<g transform="translate(${259 + i * 181} 135) rotate(149.2)">
        ${horizontalStick(-11, -14, 183, 28)}${pin(0, 0, 5)}${pin(156, 0, 5)}
      </g>`
      )}
      ${clip('mRaftDeck', 'M194 158H400L346 192H140Z', kraft(140, 158, 260, 35))}
      ${kraft(140, 191, 206, 15)}
      ${corrugated(140, 195, 206, 11)}
      ${upright}${boom}${sail}
      ${shadow(213, 179, 61, 8)}
      ${photo('blocks', 166, 84, 97, 96)}
      ${kraft(258, 165, 39, 17)}${pin(277, 174, 5)}
      ${pontoon(row, false)}
    </g>
  </g>
  <path class="mWake" d="M14 270h48m-78 -9h27m19 25h80m332 -18h85m-56 15h49M107 195h77" stroke="white" stroke-width="3" opacity=".75"/>`
}
