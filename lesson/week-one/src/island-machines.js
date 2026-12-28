import { part, photo, pin, shadow, circle, repeat, kraft, stick, horizontalStick } from './build-art.js'
import {
  rect,
  move,
  line,
  box,
  dot,
  beam,
  plank,
  gauge,
  fix,
  zone,
  socket,
  weight,
  cushion,
  roller,
  tyre,
  pan,
  floorArt,
} from './island-art.js'
import { limit } from './island-physics.js'

const pct = (t) => limit(t, 0, 1)
const turn = (a) => (a * 180) / Math.PI
const trackY = 281

// Wheel contact on the incline, with the transition spanning the wheelbase.
// The ball uses the shorter transition of a single rounded contact.
function pose(level, x) {
  const grade = level.rise / 210
  const half = level.kind === 'car' ? 40 : 3
  const y = (u) => trackY - grade * Math.max(0, 266 - u)
  const angle = Math.atan2(y(x + half) - y(x - half), 2 * half)
  return move(x, (y(x - half) + y(x + half)) / 2) + ' rotate(' + turn(angle) + ')'
}
export function race(ctx) {
  const { level, row, id } = ctx
  const { rise, zone: target, kind } = level
  const car = kind === 'car',
    top = trackY - rise
  const legs = repeat(2, (i) => {
    const x = i ? 154 : 39,
      y = top + ((x + 2 - 56) * rise) / 210 + 17
    const d = rect(x, y, 41, 320 - y)
    const leg = photo('tower', x, y - 4, 41, 332 - y)
    return (car ? leg : part(row, 12, d, leg, i)) + pin(x + 21, 310, 5)
  })
  const length = Math.hypot(210, rise)
  const gate = length / 6 + (car ? 63 : 28)
  const ramp = `<g transform="translate(56 ${top}) rotate(${turn(Math.atan2(rise, 210))})">
    <g class="mGate">${box(gate, -29, 10, 43, '#985132')}${box(gate + 1, -27, 4, 38, '#ffd18b')}</g>
    ${beam(-48, 0, 48, 23)}${part(row, 4, rect(0, 0, length, 23), beam(0, 0, length, 23))}
    ${stick(-44, -52, 16, 65)}${pin(-36, 10, 4)}${pin(gate + 5, 10, 5)}</g>`
  const moving = car
    ? `${part(row, 0, rect(-60, -91, 120, 51), photo(0, -62, -94, 124, 56))}
    ${beam(-68, -40, 136, 11)}${repeat(2, (i) => roller(i ? 40 : -40, -23, part(row, 1, circle(0, 0, 23), tyre(), i)))}`
    : part(
        row,
        13,
        circle(0, -28, 28),
        `<g transform="translate(0 -28)"><g class="mLabWheel">${photo(13, -30, -30, 60, 60)}</g></g>`
      )
  const fabric = `${kraft(266, trackY + 2, 408, 33)}${photo(id ?? 10, 265, trackY - 1, 410, 39)}
    ${line(268, trackY, 672, trackY, id === 11 ? '#b6effe' : id === 14 ? '#dc777a' : '#edc24b', 4)}`
  return `${floorArt}${legs}${ramp}${beam(252, 310, 467, 12)}
    ${socket(ctx, rect(266, trackY, 410, 38), fabric)}
    ${zone(target, trackY + 40, 68)}
    ${gauge(target - 33, trackY - 4, 66)}
    ${[target - 32, target + 32].map((x) => `<path d="M${x} 267v14" stroke="#147052" stroke-width="6"/>`).join('')}
    <g class="mRaceCar" transform="${pose(level, 91)}">${moving}</g>`
}
export function raceMotion(level, out) {
  const speed = 335 + level.rise
  const down = (2 * (266 - 91)) / speed
  const stop = down + (2 * out.distance) / speed
  const slope = Math.atan2(level.rise, 210)
  return {
    duration: stop + 0.3,
    cues: [
      [0, 5],
      [down + 0.12, 'rolling'],
      [stop + 0.12, 1],
    ],
    draw(time, put) {
      put('.mGate', move(0, 30 * pct(time / 0.12)))
      const t = Math.max(0, time - 0.12)
      const v = pct((t - down) / (stop - down))
      const x = t < down ? 91 + 175 * (t / down) ** 2 : 266 + out.distance * (2 * v - v * v)
      const dist = (Math.min(x, 266) - 91) / Math.cos(slope) + Math.max(0, x - 266)
      put('.mRaceCar', pose(level, x))
      put('.mLabWheel', `rotate(${turn(dist / (level.kind === 'car' ? 23 : 28))})`)
    },
  }
}

export function trampoline(ctx) {
  const { level, row, id } = ctx
  const ground = 282,
    goal = ground - 26 - level.zone * 0.77
  const y = ground - 26 - level.rise * 0.77
  const tubes = repeat(2, (i) => {
    const x = i ? 468 : 195
    return part(row, 12, rect(x, 42, 57, 273), photo(12, x, 31, 57, 299), i)
  })
  return `${floorArt}${tubes}${plank(184, 23, 355, 24)}
   ${pin(222, 40, 8)}${pin(496, 40, 8)}
   ${repeat(2, (i) => line(i ? 434 : 286, 47, i ? 434 : 286, 284, '#826e53', 3))}
   ${gauge(260, goal, 199)}
   <g transform="${move(535, goal)}">${zone(0, -6, 63)}</g>
   <g transform="${move(286, y + 26)}">
    <g class="mRelease">${horizontalStick(-40, 0, 128, 13)}</g>
    ${fix(0, 6)}
   </g>
   <g class="mDropBall" transform="${move(360, y)}">
     ${part(row, 13, circle(0, 0, 26), photo(13, -27, -27, 54, 54))}
   </g>
   <g class="mBouncePad">${socket(ctx, rect(255, ground, 210, 38), cushion(id || 23, 255, ground, 210, 38))}</g>
   <g class="mHighMark" opacity="0">
     <g opacity=".68">${photo(13, 333, -27, 54, 54)}</g>
     <circle cx="360" cy="0" r="27" fill="none" stroke="#fffadb" stroke-width="3" stroke-dasharray="5 6"/>
     ${line(318, 0, 402, 0, '#fff5cf', 8)}${line(318, 0, 402, 0, '#ba4d23', 4)}
   </g>`
}
export function bounceMotion(level, out) {
  const start = Math.sqrt((2 * level.rise) / 770)
  const peak = start * (1 + out.e),
    duration = start * (1 + out.e * 2) + 0.26
  return {
    duration,
    cues: [
      [0.02, 5],
      [start + 0.14, 13],
      [duration - 0.12, 14],
    ],
    draw(time, put, attr) {
      put('.mRelease', `rotate(${84 * pct(time / 0.14)})`)
      const t = Math.max(0, time - 0.14)
      const dt = Math.max(0, t - start)
      const height = Math.max(0, t < start ? level.rise - 385 * t * t : 770 * dt * (start * out.e - dt / 2))
      const press = 7 * Math.max(0, 1 - Math.abs(t - start) / 0.055)
      put('.mDropBall', move(360, 256 - height * 0.77 + press))
      put('.mBouncePad', `translate(0 320) scale(1 ${1 - press / 38}) translate(0 -320)`)
      attr('.mHighMark', 'opacity', t >= peak ? 1 : 0)
      if (t >= peak) {
        put('.mHighMark', move(0, 256 - out.height * 0.77))
        attr('.mHighMark path:last-child', 'stroke', out.ok ? '#087253' : '#ba4d23')
      }
    },
  }
}

export function balance(ctx) {
  const { row, level, id } = ctx
  const { left, right, load } = level
  const panAt = (x, i) => `<g transform="${move(x, 0)}">
    ${part(row, 9, rect(-44, -44, 88, 44), pan(0, -46, 92, 46), i)}
    ${i === 0 ? weight(load, 0, -40) : socket(ctx, rect(-38, -96, 76, 54), weight(id - 16, 0, -40))}
  </g>`
  return `${floorArt}${shadow(360, 318, 202, 15)}
    ${part(row, 12, rect(326, 183, 68, 126), photo(12, 324, 170, 72, 147))}
    ${plank(232, 302, 256, 19)}
    ${gauge(73, 176, 574)}
    ${stick(348, 151, 24, 91)}${pin(360, 220, 7)}
    ${[112, 608].map((x) => `${stick(x - 9, 246, 18, 81)}${pin(x, 302, 5)}`).join('')}
    <g transform="translate(360 176)">
      <g class="mBeam">
        ${part(row, 5, rect(-264, -13, 528, 26), horizontalStick(-264, -14, 528, 28))}
        ${repeat(21, (i) => line((i - 10) * 22, -10, (i - 10) * 22, -4, '#764824', 2))}
        <g transform="translate(0 -12)">${panAt(-left, 0)}${panAt(right, 1)}</g>
      </g>
      ${dot(0, 0, 17, '#956326')}${pin(0, 0, 13)}
    </g>`
}
export function scaleMotion(level, out) {
  // The beam hits the post when its underside reaches the top corner.
  // A larger unbalanced turning moment reaches that stop sooner.
  const angle = Math.atan2(70, 248) - Math.asin(13 / Math.hypot(70, 248))
  const contact = out.ok ? 0 : Math.sqrt((2 * angle) / Math.abs(out.acceleration))
  const duration = Math.max(1.52, contact + 0.42)
  return {
    duration,
    cues: out.ok
      ? [[0, 5]]
      : [
          [0, 5],
          [contact, 7],
        ],
    draw(t, put) {
      const bounce = pct((t - contact) / 0.36)
      const a = out.ok
        ? Math.sin(t * 10) * 4 * Math.exp(-3 * t) * (1 - t / duration)
        : t < contact
          ? turn(0.5 * out.acceleration * t ** 2)
          : Math.sign(out.moment) * turn(angle) * (1 - 0.42 * bounce * (1 - bounce))
      put('.mBeam', 'rotate(' + a + ')')
    },
  }
}

export function crane(ctx) {
  const { row, level, id } = ctx
  const stage = 300 - level.rise * 0.64
  const spool = `<g class="mLiftWheel">${photo(1, -36, -36, 72, 72)}${line(-3, -28, 3, 28, '#8c3226', 4)}</g>`
  const basket = part(row, 9, rect(-56, -42, 112, 42), pan(0, -44, 110, 45))
  const rope = `<path d="M181 64a35 35 0 0 1 35 -35H493a35 35 0 0 1 35 35" stroke="#694720" stroke-width="7" fill="none"/>
   <path d="M181 64a35 35 0 0 1 35 -35H493a35 35 0 0 1 35 35" stroke="#ffd890" stroke-width="4" stroke-dasharray="3 4" fill="none"/>`
  return `${floorArt}${beam(210, 59, 294, 23)}
   ${[216, 493].map((x) => stick(x - 13, 75, 26, 255) + pin(x, 93, 7)).join('')}
   ${beam(117, 300, 126, 23)}
   ${plate(52, stage, 72)}${gauge(65, stage, 172)}
   ${part(row, 6, rect(257, 15, 194, 29), rope)}
   <g transform="translate(216 64)">${part(row, 1, circle(0, 0, 35), spool)}${fix(0, 0)}</g>
   <g transform="translate(493 64)">${spool}${fix(0, 0)}</g>
   <line class="mLeftCord" x1="181" x2="181" y1="64" y2="193" stroke="#96652e" stroke-width="6"/>
   <line class="mRightCord" x1="528" x2="528" y1="64" y2="95" stroke="#96652e" stroke-width="6"/>
   <g class="mLiftPan" transform="translate(181 300)">
     <path d="M-47 -29L0 -107L47 -29" stroke="#855f32" stroke-width="5" fill="none"/>
     ${photo('bear', -19 - 6 * level.load, -71 - 16 * level.load, 38 + 12 * level.load, 40 + 16 * level.load)}${basket}${fix(0, -18)}
   </g>
   <g class="mCounter" transform="translate(528 160)">
     <path d="M-51 0L0 -65L51 0" stroke="#855f32" stroke-width="5" fill="none"/>
     ${beam(-55, 0, 110, 16)}${socket(ctx, rect(-44, -54, 88, 53), weight(id - 16, 0, 0))}
   </g>`
}
function plate(x, y, w) {
  return `${kraft(x, y, w, 320 - y)}${beam(x - 10, y, w + 20, 17)}${zone(x + w / 2, y, w + 20)}`
}
export function liftMotion(level, out) {
  return {
    duration: 1.56,
    cues: [
      [0, 6],
      [1.24, 7],
    ],
    draw(t, put, attr) {
      const brake = Math.max(0, t - 1.24)
      const rise =
        out.height * 0.64 * (pct(t / 1.24) ** 2 + 0.035 * Math.sin((brake * Math.PI) / 0.32) * Math.exp(-6 * brake))
      // Equal weights stay in balance. With too little counterweight the
      // basket stays against the bottom stop and the lighter pan swings.
      const sway = out.height === 0 && !out.balanced ? Math.sin(t * 12) * 7 * Math.exp(-2.1 * t) * (1 - t / 1.56) : 0
      put('.mLiftPan', move(181, 300 - rise))
      put('.mCounter', move(528, 160 + rise) + ` rotate(${sway} 0 -65)`)
      attr('.mLeftCord', 'y2', 193 - rise)
      attr('.mRightCord', 'y2', 95 + rise)
      put('.mLiftWheel', 'rotate(' + turn(rise / 35) + ')')
    },
  }
}
