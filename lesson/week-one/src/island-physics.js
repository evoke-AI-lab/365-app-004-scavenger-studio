// Screen units, seconds. The same calculations drive the model,
// the feedback and the path shown under the player's finger.
export const limit = (x, a, b) => Math.max(a, Math.min(x, b))
export const loadOf = (id) => id - 16
const deckLimit = 31
export const bridgeClearance = 67
export function deckDrop(span, cargo, id) {
  // Small deflections scale with the cube of the span. At large sags
  // tension builds between the two anchored ends and limits the drop.
  const linear = (span / 266) ** 3 * (cargo + 0.8) * { 15: 37, 4: 7.8, 5: 1.7 }[id]
  const excess = linear - deckLimit
  return excess <= 0 ? linear : deckLimit + (58 * excess) / (80 + excess)
}
const aim = (error, margin, low, high) => ({ ok: Math.abs(error) <= margin, why: error < 0 ? low : high })

export function experiment(level, id) {
  const { kind, rise, load, wind, zone, draft, left, right, drops, volume, span } = level
  const mass = loadOf(id)
  switch (kind) {
    case 'ball':
    case 'car': {
      // At a fixed slope and launch height, loss to rolling resistance
      // is approximately proportional to distance on each test surface.
      const resistance = { 14: 1.29, 10: 2.14, 11: 3.02 }[id]
      const distance = rise * resistance * (kind === 'ball' ? 1 : 0.96)
      const stop = 266 + distance
      return { stop, distance, ...aim(stop - zone, 32, '停得太早，換較滑的墊。', '滑得太遠，換較粗的墊。') }
    }
    case 'bounce': {
      // Height is proportional to the square of restitution.
      const e = { 23: 0.5, 24: 0.74, 25: 0.89 }[id]
      const height = rise * e * e
      return { height, e, ...aim(height - zone, 14, '彈得太低，換彈力較大的墊。', '彈得太高，換較軟的墊。') }
    }
    case 'sail': {
      const run = (57 * wind * (id - 19) * 2) / (1 + load)
      // At high speed, the steeper bow wave adds resistance.
      const distance = run - Math.max(0, run - 360) * 0.49
      return { distance, ...aim(127 + distance - zone, 30, '風力不夠，試試較大的帆。', '駛得太遠，換較小的帆。') }
    }
    case 'float': {
      // Model the two pontoons as a constant waterplane near their
      // waterline. Each mass unit displaces another 12 units of water.
      const depth = 2 + 12 * (load + mass)
      return { depth, ...aim(depth - draft, 2, '船身太高，加重一點。', '船身太低，減輕一點。') }
    }
    case 'scale': {
      const moment = mass * right - load * left
      // Both weights and the uniform 528-unit beam resist rotation.
      const inertia = load * left ** 2 + mass * right ** 2 + (1.6 * 528 ** 2) / 12
      const acceleration = (flightGravity * moment) / inertia
      return { moment, acceleration, ...aim(moment, 0, '左邊較低，右邊要加重。', '右邊較低，換輕一點的砝碼。') }
    }
    case 'lift': {
      // Equal time before the brake catches on each test. An ideal
      // pulley gives a = g*(m2-m1)/(m2+m1). There is a lower stop.
      const height = limit((288 * (mass - load)) / (mass + load), 0, 176)
      const balanced = mass === load
      const low = balanced ? '兩邊一樣重，換重一點的砝碼。' : '升得不夠高，換重一點的砝碼。'
      return { height, balanced, ...aim(height - rise, 9, low, '升得太高，換輕一點的砝碼。') }
    }
    case 'bridge': {
      const flex = deckDrop(span, load, id)
      const wet = flex >= bridgeClearance
      return {
        flex,
        wet,
        ok: flex <= deckLimit,
        why: wet ? '橋面碰到水，換較硬的材料。' : '橋面下彎，換較硬的材料。',
      }
    }
    case 'rain': {
      const held = Math.min(drops, { 11: 0, 10: 2, 14: 4 }[id])
      const caught = drops - held
      return { held, caught, ...aim(caught - volume, 0, '水太少，換吸水較少的屋頂。', '水太多，換吸水較多的屋頂。') }
    }
    default:
      throw Error('Unknown experiment ' + kind)
  }
}

export const sling = { x: 164, y: 214, ground: 320 }
export const ammo = {
  13: { radius: 20, speed: 5.3, mass: 1, drag: 0.05, drift: 0.55 },
  1: { radius: 16, speed: 5.8, mass: 0.57, drag: 0.25, drift: 1 },
  16: { radius: 19, speed: 6.05, mass: 0.2, drag: 1.15, drift: 1.7 },
}
export const clampPull = ([back, down]) => [limit(back, 0, 113), limit(down, -28, 83)]
export function field(level) {
  const { x, height, width, kind } = level
  const base = sling.ground - height
  return {
    base,
    wall: (sling.x + x) / 2,
    edge: x - (kind === 'catch' ? width / 2 : 8),
    top: base - (kind === 'catch' ? 68 : kind === 'domino' ? 84 : 118),
  }
}
export const hurdleWidth = 24
export const flightGravity = 740

// Snap a near miss to a *real* nearby pull, never force a hit after
// release. A heavy target can still reject every shot with light paper.
const directions = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
  [0.707, 0.707],
  [-0.707, 0.707],
  [0.707, -0.707],
  [-0.707, -0.707],
]
export function guidePull(level, id, input, tolerance, previous) {
  const pull = clampPull(input)
  if (!tolerance || pull[0] < 28 || forecast(level, id, pull).ok) return pull
  if (
    previous &&
    Math.hypot(previous[0] - pull[0], previous[1] - pull[1]) <= tolerance &&
    forecast(level, id, previous).ok
  )
    return previous
  if (level.strong && id === 16) return pull
  for (const distance of [tolerance * 0.38, tolerance * 0.72, tolerance]) {
    for (const [x, y] of directions) {
      const nearby = clampPull([pull[0] + x * distance, pull[1] + y * distance])
      if (forecast(level, id, nearby).ok) return nearby
    }
  }
  return pull
}

// Constant gravity and linear horizontal drag. A crosswind moves lighter
// objects more. The elastic returns the pouch to its rest point first.
export function forecast(level, id, pull) {
  const { x, width, kind, roof, barrier, wind, strong } = level
  const { base, wall, top, edge } = field(level)
  const { radius: r, speed, mass, drag, drift } = ammo[id]
  const [dx, dy] = clampPull(pull)
  const start = dx * speed
  const up = dy * speed
  const steady = (wind * drift) / drag
  const points = []
  const step = 1 / 120
  let previousY = sling.y
  const result = (impact, why, vx, vy) => ({
    ok: impact === 'target',
    impact,
    why,
    vx,
    vy,
    points,
    seconds: (points.length - 1) * step,
  })
  for (let frame = 0; frame <= 240; frame++) {
    const t = frame * step
    const damp = Math.exp(-drag * t)
    const vx = (start - steady) * damp + steady
    const vy = -up + flightGravity * t
    const px = sling.x + ((start - steady) * (1 - damp)) / drag + steady * t
    const py = sling.y - up * t + (flightGravity * t * t) / 2
    const point = { x: px, y: py }
    points.push(point)
    if (Math.abs(px - wall) <= hurdleWidth / 2 + r) {
      if (barrier && py + r >= sling.ground - barrier) return result('wall', '碰到矮牆，手指再向下拉。', vx, vy)
      if (roof && py - r <= roof) return result('roof', '碰到上方，試試飛低一點。', vx, vy)
    }
    if (kind === 'catch') {
      const offset = Math.abs(px - x)
      if (vy > 0 && previousY <= top && py >= top && offset <= width / 2 - r - 3) {
        point.y = top
        return result('target', '', vx, vy)
      }
      if (py + r >= top && py - r < base && Math.abs(offset - width / 2) <= r + 3)
        return result('edge', px < x ? '碰到杯邊，再拉遠一點。' : '飛得太遠，拉近一點。', vx, vy)
    } else if (px + r >= x && px - r < x + (kind === 'domino' ? 13 : 58) && py + r >= top && py - r <= base) {
      if (strong && mass * Math.hypot(vx, vy) < 220) return result('soft', '推力不夠，試試較重的小球。', vx, vy)
      // Only the horizontal impulse contributes to the turning moment
      // about a reinforced target's foot. Aim higher for more leverage.
      const arm = limit((base - py) / (base - top), 0, 1)
      if (strong && mass * vx * arm < 90) return result('soft', '碰得太低，試試瞄準上方。', vx, vy)
      return result('target', '', vx, vy)
    }
    const onShelf = px + r >= edge && px - r <= (kind === 'catch' ? x + width / 2 : 730)
    if (onShelf && py + r >= base && level.height > 0) return result('shelf', '碰到台邊，試試飛高一點。', vx, vy)
    if (py + r >= sling.ground || px - r > 720 || px + r < 0) {
      point.y = Math.min(py, sling.ground - r)
      return result('ground', px < x ? '還差一點，向左下多拉一點。' : '飛過了，輕輕拉。', vx, vy)
    }
    previousY = py
  }
  return result('ground', '再拉一次。', 0, 0)
}
