// The two rigid sticks turn in opposite directions about one brass fastener.
// Each carries a handle on one side of the pivot and a flat pad on the other.
// Coordinates are in the 620 × 392 front view. Times below are in seconds.
export const homeX = 453
export const floor = 318
export const radius = 33
export const restY = floor - radius
export const carryY = 223
export const armLength = 110
export const closeAngle = 28
export const spread = 17
export const bowlX = 151
export const rim = 256
export const insideY = 336
export const limitX = (x) => Math.min(505, Math.max(115, x))
const rad = Math.PI / 180

export function leverPose(squeeze) {
  const turn = spread * (1 - squeeze)
  const angle = (closeAngle + turn) * rad
  // The ends of the compression spring are pinned to the handles.
  return {
    turn,
    springX: 40 * Math.sin(angle),
    springY: -40 * Math.cos(angle),
  }
}

// Centre of a ball touching the inside of the bowl. The worktop curves
// into the thick rim, then the bowl narrows by one unit for every two down.
// Offset both surfaces by the paper radius to keep the whole ball inside.
const gravity = 1650
const corner = 20
const arcRadius = radius + corner
const wallAngle = Math.atan2(2, 1)
const down = Math.sin(wallAngle)
const across = Math.cos(wallAngle)
const joinX = rim - arcRadius * down
const joinY = floor + corner - arcRadius * across
export const bowlLimit = joinX - (insideY - joinY) * (across / down)

export function dropPath(x, y) {
  const inBowl = x < rim
  const ground = inBowl ? insideY : restY
  const slides = inBowl && x > bowlLimit
  const curves = slides && x > joinX
  const angle = curves ? Math.asin((rim - x) / arcRadius) : wallAngle
  const firstY = curves
    ? floor + corner - arcRadius * Math.cos(angle)
    : slides
      ? insideY - (x - bowlLimit) * (down / across)
      : ground
  const hit = Math.sqrt((2 * Math.max(0, firstY - y)) / gravity)

  // Absorb the impact normal to the lip. The tangential speed increases
  // with the height lost on the curve and then on the straight side.
  const entry = gravity * hit * (slides ? Math.sin(angle) : 1)
  const startY = curves ? joinY : firstY
  const along = Math.sqrt(entry ** 2 + 2 * gravity * Math.max(0, startY - firstY))
  const roll = curves ? (2 * arcRadius * (wallAngle - angle)) / (entry + along) : 0
  const exit = Math.sqrt(along ** 2 + 2 * gravity * Math.max(0, ground - startY))
  const slide = slides ? (2 * (ground - startY)) / ((along + exit) * down) : 0
  const land = hit + roll + slide
  const rebound = exit * (slides ? down : 1) * 0.14
  const end = land + (2 * rebound) / gravity
  function at(t) {
    if (t < hit) return { x, y: y + (gravity * t * t) / 2 }
    if (t < hit + roll) {
      const dt = t - hit
      const a = angle + (dt * (entry + ((along - entry) * dt) / (2 * roll))) / arcRadius
      return { x: rim - arcRadius * Math.sin(a), y: floor + corner - arcRadius * Math.cos(a) }
    }
    if (t < land) {
      const dt = t - hit - roll
      const distance = dt * (along + (gravity * down * dt) / 2)
      return { x: Math.min(x, joinX) - across * distance, y: startY + down * distance }
    }
    const dt = Math.min(end, t) - land
    return { x: slides ? bowlLimit : x, y: ground - dt * (rebound - (gravity * dt) / 2) }
  }
  return { inBowl, hit, land, end, at }
}
