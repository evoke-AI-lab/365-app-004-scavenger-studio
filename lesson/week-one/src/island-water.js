import { part, photo, pin, shadow, repeat, kraft, stick, clip } from './build-art.js'
import {
  rect,
  move,
  line,
  box,
  dot,
  beam,
  plank,
  gauge,
  zone,
  socket,
  weight,
  cargo,
  sailShape,
  sailCloth,
  littleTruck,
  floorArt,
  arrow,
} from './island-art.js'
import { bridgeClearance, flightGravity, limit } from './island-physics.js'

const pct = (t) => limit(t, 0, 1)
const water = 230
const ripple = (x) => `<path d="M${x} 0q22 -4 44 0t36 0" fill="none" stroke="#f4ffff" stroke-width="3"/>`
const waves = `${box(-500, water, 1750, 180, '#228aa862', 0)}
  <g transform="translate(0 230)">${repeat(10, (i) => ripple(i * 81 - 30))}</g>
  ${repeat(13, (i) => `<g opacity=".7" transform="${move(((i * 237) % 799) - 32, water + 12 + ((i * 48) % 106))}">${ripple(0)}</g>`)}`
function hull(row, x, y, w, h) {
  return repeat(2, (i) => {
    const sx = x + i * (w + 10)
    return `<g transform="${move(sx, y)}">
      ${part(
        row,
        8,
        rect(0, 0, w, h),
        `<g transform="translate(${w} 0) rotate(90)">${photo(8, 0, 0, h, w)}</g>
      ${repeat(2, (j) => line(w * (0.21 + 0.5 * j), 0, w * (0.21 + 0.5 * j), h - 3, '#b38a4a', 6))}`,
        i
      )}
    </g>`
  })
}
function breeze(n) {
  return `<g class="mBreeze">${repeat(
    n,
    (i) => `<g transform="${move(28, 39 + 32 * i)}">
    ${line(2, 0, 51, 0, '#fffeec', 10)}${line(2, 0, 50, 0, '#27687f', 4)}
    <path d="M41 -9L53 0L41 9" stroke="#246984" fill="none" stroke-width="4"/>
  </g>`
  )}</g>`
}
export function voyage(ctx) {
  const { level, id, row } = ctx
  const { load, zone: target, wind } = level
  const sail = (id ?? 22) - 19
  return `${breeze(wind)}${shadow(target, 244, 80, 8)}
    ${[target - 30, target + 30].map((x) => `${stick(x - 8, 228, 16, 79)}${pin(x, 258, 4)}`).join('')}
    ${zone(target, 256, 66, 21)}
    <g class="mRaft" transform="${move(127, 241)}">
      ${hull(row, -98, -31, 93, 51)}
      ${beam(-99, -44, 198, 17)}
      ${part(row, 2, rect(-15, -225, 21, 182), photo(2, -17, -230, 25, 190))}
      ${plank(-15, -74, 148, 13)}
      <g transform="translate(8 -75)">${socket(ctx, sailShape(sail).shape, sailCloth(sail))}</g>
      ${cargo(load, -57, -43)}
      <path d="M-11 8H11L0 25Z" fill="#fff9d8" stroke="#18574e" stroke-width="3"/>
    </g>
    ${waves}
    <g class="mSpray" opacity="0">${repeat(4, (i) => `<g transform="${move(-100 - 16 * i, 235 + i * 6)} scale(.45)">${ripple(0)}</g>`)}</g>`
}
export function voyageMotion(level, out) {
  // A short gust followed by free coasting against linear water drag.
  const k = 3.2,
    gust = 1.25,
    duration = 2.75
  const travel = (t) =>
    t <= gust ? t - (1 - Math.exp(-k * t)) / k : gust - ((1 - Math.exp(-k * gust)) * Math.exp(-k * (t - gust))) / k
  return {
    duration,
    cues: [
      [0, 11],
      [0.84, 'water'],
      [2.1, 'water'],
    ],
    draw(t, put, attr) {
      const x = 127 + (out.distance * travel(t)) / travel(duration)
      const wave = Math.sin(t * 7) * Math.sin((Math.PI * t) / duration)
      put('.mRaft', move(x, 241 + wave * 3) + ' rotate(' + wave * 1.7 + ')')
      put('.mSpray', move(x, 0))
      attr('.mSpray', 'opacity', Math.sin((Math.PI * t) / duration))
      put('.mBreeze', move(Math.sin((Math.PI * t) / gust) * 7, 0))
    },
  }
}

export function buoyancy(ctx) {
  const { row, level, id } = ctx
  const { load, draft } = level
  const plankShape = rect(-241, -107, 482, 23)
  return `<g class="mFloatLab" transform="${move(360, water + 2 + load * 12)}">
    ${hull(row, -229, -87, 224, 92)}
    ${part(row, 4, plankShape, beam(-241, -107, 482, 23))}
    ${cargo(load, -86, -106)}
    ${socket(ctx, rect(26, -176, 116, 69), weight(id - 16, 84, -106, 1.3))}
    ${gauge(-207, -draft, 414)}
  </g>${waves}
  ${line(-310, water, 950, water, '#0d5674', 3)}
  ${arrow(77, water)}${arrow(644, water, 180)}`
}
export function floatMotion(level, out) {
  const duration = 2.3
  return {
    duration,
    cues: [
      [0.22, 8],
      [0.75, 'water'],
    ],
    draw(t, put) {
      const dip = 1 - Math.cos(8 * t) * Math.exp(-2.6 * t) * (1 - t / duration)
      const depth = 2 + level.load * 12
      put('.mFloatLab', move(360, water + depth + (out.depth - depth) * dip))
    },
  }
}

const deckY = water - bridgeClearance
function bridgePath(span, flex) {
  const x = (720 - span) / 2
  return `M${x} ${deckY}q${span / 2} ${2 * flex} ${span} 0`
}
function bridgeOutline(span, flex) {
  const x = (720 - span) / 2
  // A replacement can land anywhere from the original span down to the
  // sagging deck. Only the green target changes, the deck still bends.
  return `M${x} ${deckY - 6}h${span}v31q-${span / 2} ${2 * flex} -${span} 0Z`
}
export function crossing(ctx) {
  const { row, level, id } = ctx
  const { span, load } = level
  const x = (720 - span) / 2
  const ends = repeat(2, (i) => {
    const sx = x - 45
    return `<g transform="translate(${i ? 720 : 0} 0) scale(${i ? -1 : 1} 1)">
      ${kraft(-410, 178, 420 + x - 79, 150)}${beam(-420, deckY, 420 + x, 22)}
      ${part(row, 12, rect(sx, 186, 49, 132), photo(12, sx, 182, 49, 145), i)}
      <g transform="translate(${sx - 4} 204) rotate(44)">
        ${part(row, 5, rect(-12, 0, 24, 104), stick(-13, -5, 26, 119) + pin(0, 4, 5) + pin(0, 100, 5), i)}
      </g>
    </g>`
  })
  const hue = id === 15 ? '#c24b78' : id === 4 ? '#a2692e' : '#cc9551'
  const width = id === 15 ? 9 : id === 4 ? 20 : 16
  const deck = `<g class="mDeck" fill="none">
    <path d="${bridgePath(span, 0)}" stroke="#764a30" stroke-width="${width + 2}" transform="translate(0 ${width * 0.5})"/>
    <path d="${bridgePath(span, 0)}" stroke="${hue}" stroke-width="${width}" transform="translate(0 ${width * 0.41})"/>
    <path d="${bridgePath(span, 0)}" stroke="#ffdfa3" stroke-width="${width * 0.46}" stroke-dasharray="${id === 4 ? '3 6' : '84 4'}" transform="translate(0 ${width * 0.43})"/>
  </g>`
  return `${ends}${waves}${socket(ctx, bridgeOutline(span, 0), deck)}
    ${line(644, deckY, 644, 54, '#ae713d', 6)}<path d="M644 54l56 17 -56 19Z" fill="#098567" stroke="#fff0bc" stroke-width="3"/>
    <g class="mCrossTruck" transform="translate(74 ${deckY}) scale(.79)">${littleTruck(load)}</g>
    <g class="mWake" opacity="0" pointer-events="none" transform="translate(360 ${water})">
      ${box(-1, 0, 2, 23, '#319fc485', 0)}<path d="M-1 0Q-.5 -5 0 0T1 0" stroke="#d3faff" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/>
    </g>
    <g class="mSplash" opacity="0" pointer-events="none">
      ${repeat(8, (i) => `<g class="mFleck${i}">${dot(0, 0, i % 2 ? 4 : 6, '#3288a9')}${dot(0, -1, i % 2 ? 3 : 5, '#d9ffff')}</g>`)}
    </g>`
}
export function bridgeMotion(level, out) {
  const { span } = level
  const duration = out.ok ? 2.65 : 1.95
  // Find when the loaded centre first touches the water, using the
  // inverse of the easing curve below. The splash sound shares this time.
  const reach = out.wet ? (span / 2) * Math.sqrt(1 - bridgeClearance / out.flex) : 0
  const contact = (1.35 / Math.PI) * Math.acos(limit(reach / 143 - 1, -1, 1))
  const cues = [
    [0, 1],
    [1, 4],
    [duration - 0.24, out.ok ? 1 : 15],
  ]
  if (out.wet) cues.push([contact, 'water'])
  cues.sort(([a], [b]) => a - b)
  return {
    duration,
    cues,
    draw(t, put, attr) {
      const u = pct(t / (out.ok ? duration : 1.35))
      const x = 74 + (out.ok ? 572 : 286) * (0.5 - 0.5 * Math.cos(Math.PI * u))
      const q = limit((x - 360) / (span / 2), -1, 1)
      const bend = out.flex * (1 - q * q)
      // Place both tyres on the same deflected deck. A rigid wheelbase
      // rides a chord of the curve, not its centre tangent.
      const surface = (offset) => deckY + bend * Math.max(0, 1 - ((x + offset * 0.79 - 360) / (span / 2)) ** 2)
      const rear = surface(-45),
        front = surface(47)
      const y = (rear + front) / 2 - 1.58
      const tilt = (Math.atan2(front - rear, 92 * 0.79) * 180) / Math.PI
      attr('.mDeck path', 'd', bridgePath(span, bend))
      attr('.mSocket', 'd', bridgeOutline(span, bend))
      put('.mCrossTruck', move(x, y) + ` rotate(${tilt}) scale(.79)`)
      put('.mLabWheel', `rotate(${(((x - 74) / (23 * 0.79)) * 180) / Math.PI})`)
      if (out.wet && t < contact) {
        attr('.mWake', 'opacity', 0)
        attr('.mSplash', 'opacity', 0)
      } else if (out.wet) {
        const dt = t - contact
        const width = (span / 2) * Math.sqrt(Math.max(0, 1 - bridgeClearance / bend))
        attr('.mWake', 'opacity', 1)
        put('.mWake', move(360, water) + ' scale(' + width + ' 1)')
        attr('.mSplash', 'opacity', dt < 0.65 ? 1 : 0)
        for (let i = 0; i < 8 && dt < 0.65; i++) {
          const y = water - (132 + (i % 4) * 33) * dt + (flightGravity * dt ** 2) / 2
          const offset = (i < 4 ? -1 : 1) * (19 + (188 - (i % 4) * 29) * dt)
          attr('.mFleck' + i, 'opacity', y < water ? 1 : 0)
          put('.mFleck' + i, move(360 + offset, y))
        }
      }
    },
  }
}

const roofY = (x) => 75 + (x - 147) * 0.23
const dropX = (i) => 166 + ((i * 97) % 277)
export function shower(ctx) {
  const { id, level, row } = ctx
  const { drops, volume } = level
  const legs = repeat(2, (i) => {
    const x = i ? 408 : 186,
      y = roofY(x) + 18
    return part(row, 5, rect(x, y, 29, 318 - y), stick(x - 2, y - 13, 33, 330 - y) + pin(x + 14, y + 17, 6), i)
  })
  const rim = 'M461 174H590L575 317H476Z'
  const bowl = `${photo(9, 454, 165, 143, 157)}
    <path d="${rim}" fill="#fefceb" fill-opacity=".89"/>
    ${clip('mTank', rim, box(455, 314, 143, 137, 'url(#mRainBlue)', 0).replace('<rect ', '<rect class="mRainFill" '))}
    <path d="${rim}" stroke="#bd6a65" stroke-width="4" fill="none"/>
    ${repeat(7, (i) => line(475, 297 - i * 17, 490, 297 - i * 17, '#925340', 2))}
    ${gauge(462, 314 - volume * 17, 131)}`
  return `${floorArt}${legs}${part(row, 9, rect(460, 174, 132, 142), bowl)}
    ${photo('bear', 235, 165, 121, 152)}
    <g transform="translate(147 75) rotate(12.95)">
      ${socket(ctx, rect(0, 0, 389, 34), photo(id ?? 11, -1, 0, 392, 31) + line(0, 0, 389, 0, '#f7eed6', 2))}
    </g>
    ${repeat(
      drops,
      (i) => `<g class="mRaindrop mRain${i}" transform="${move(dropX(i), 25 + (i % 2) * 15)}">
      <path d="M0 -16Q-18 7 0 9Q18 7 0 -16Z" fill="url(#mRainBlue)" stroke="#267492" stroke-width="2"/>
      ${dot(-2, -1, 2.5, '#fff')}</g>`
    )}`
}
export function showerMotion(level, out) {
  const duration = 1.44 + (level.drops - 1) * 0.28
  const cues = Array.from({ length: level.drops }, (_, i) => [0.39 + i * 0.28, i < out.held ? 14 : 9])
  return {
    duration,
    cues,
    draw(t, put, attr) {
      let n = 0
      for (let i = 0; i < level.drops; i++) {
        const dt = Math.max(0, t - i * 0.28),
          cl = '.mRain' + i
        const from = dropX(i),
          sy = 25 + (i % 2) * 15
        const absorbed = i < out.held
        const x = from + (522 - from) * pct((dt - 0.39) / 0.6) ** 2
        const y =
          dt < 0.39
            ? sy + (roofY(from) - 10 - sy) * (dt / 0.39) ** 2
            : roofY(x) - 10 + 175 * pct((dt - 0.99) / 0.43) ** 2
        const hidden = absorbed ? dt >= 0.39 : y >= 310 - 17 * n
        if (!absorbed && hidden) n++
        put(cl, move(x, y))
        attr(cl, 'opacity', hidden ? 0 : 1)
      }
      put('.mRainFill', move(0, -17 * n))
    },
  }
}
