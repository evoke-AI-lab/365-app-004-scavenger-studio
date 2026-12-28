import { rollTime } from './build-motion.js'

// Short, local Web Audio effects. All times are relative to the drop or replay,
// including the brief pause while the last part fits into the picture.
export function buildSounds() {
  const Context = window.AudioContext || window.webkitAudioContext
  let audio, noise, grains, output
  let enabled = !!Context
  const voices = new Set()

  // Two reusable textures for the filters. The second has short, irregular
  // impulses for the patter of rain, loose caps and little wheels.
  function texture(grainy) {
    const buffer = audio.createBuffer(1, 24000, 24000)
    const data = buffer.getChannelData(0)
    let level = 1
    for (let i = 0; i < data.length; i++) {
      if (grainy) level = Math.random() < 0.006 ? 0.24 + Math.random() * 0.76 : level * 0.981
      data[i] = (Math.random() * 2 - 1) * level
    }
    return buffer
  }

  // Opening an audio device can take several frames. Prepare it while the
  // board is loading, without starting any effects before a gesture.
  function prepare() {
    if (!enabled) return
    try {
      if (!audio || audio.state === 'closed') {
        voices.clear()
        output = null
        audio = new Context({ latencyHint: 'interactive' })
        if (audio.state === 'running') audio.suspend().catch(() => {})
        noise = texture(false)
        grains = texture(true)
      }
      return audio
    } catch {
      // A school device can block Web Audio. Play must still work silently.
    }
  }

  // Safari may only activate sound on the release of the first touch. Retry
  // there as well as on pickup, including after an interruption on iOS.
  function unlock() {
    if (!enabled || !audio || audio.state === 'closed' || audio.state === 'running') return
    try {
      audio.resume().catch(() => {})
    } catch {
      // Some restricted web views throw synchronously instead of rejecting.
    }
  }

  function stop() {
    if (!output) return
    if (audio.state !== 'closed') {
      const now = audio.currentTime
      output.gain.setTargetAtTime(0, now, 0.004)
      for (const source of voices) source.stop(now + 0.025)
    }
    voices.clear()
    output = null
  }

  function play(id, scene) {
    if (!prepare()) return
    try {
      if (audio.state !== 'running' && voices.size) stop()
      unlock()
      if (!output) {
        output = audio.createGain()
        output.gain.value = 0.68
        output.connect(audio.destination)
      }
      const start = audio.currentTime + 0.004
      // Use the audio clock for the whole sequence. There are no timers
      // competing with a drag, and replay or mute can stop every pending sound.
      function voice(at, length, volume, attack, from, to, type = 'noise', hold = 0) {
        const t = start + at
        const gain = audio.createGain()
        gain.gain.setValueAtTime(0, t)
        gain.gain.linearRampToValueAtTime(volume, t + attack)
        if (hold) gain.gain.linearRampToValueAtTime(volume * 0.83, t + attack + hold)
        gain.gain.exponentialRampToValueAtTime(0.0001, t + length)
        gain.connect(output)
        const pitched = type === 'sine' || type === 'triangle'
        const source = pitched ? audio.createOscillator() : audio.createBufferSource()
        const filter = pitched ? source : audio.createBiquadFilter()
        if (pitched) {
          source.type = type
        } else {
          source.buffer = type === 'grains' ? grains : noise
          source.loop = true
          filter.type = 'bandpass'
          filter.Q.value = 0.78
          source.connect(filter)
        }
        filter.frequency.setValueAtTime(from, t)
        filter.frequency.exponentialRampToValueAtTime(to, t + length)
        filter.connect(gain)
        voices.add(source)
        source.onended = () => voices.delete(source)
        if (pitched) source.start(t)
        else source.start(t, Math.random())
        source.stop(t + length)
      }
      scheduleEffects(id, scene, voice)
    } catch {
      stop()
    }
  }
  return {
    get available() {
      return !!Context
    },
    get enabled() {
      return enabled
    },
    toggle() {
      enabled = !enabled
      if (enabled) unlock()
      else stop()
    },
    prepare,
    unlock,
    stop,
    play,
  }
}

// Keep the material contact and the later movement on the same timeline.
export function scheduleEffects(id, scene, voice) {
  const tap = (at, hz, strength = 1) => {
    voice(at, 0.095, 0.27 * strength, 0.002, hz, hz * 0.82, 'sine')
    voice(at, 0.055, 0.16 * strength, 0.001, hz * 2.3, hz * 2.2, 'sine')
    voice(at, 0.068, 0.34 * strength, 0.002, 2500, 950)
  }
  const rustle = (at, length, hz, strength = 1) => voice(at, length, 0.32 * strength, length * 0.34, hz, hz * 0.42)
  const pop = (at, hz, strength = 1) => voice(at, 0.15, 0.3 * strength, 0.008, hz, hz * 2.45, 'sine')
  const toot = (at) => {
    voice(at, 0.22, 0.13, 0.082, 470, 445, 'triangle')
    voice(at, 0.22, 0.08, 0.082, 585, 553, 'triangle')
  }
  // Material IDs follow the photos in market.js. Even the quiet, soft
  // materials have a short contact sound at the instant they fit.
  if (id != null) {
    switch (id) {
      case 0: // Tissue box
        tap(0, 260)
        tap(0.06, 342, 0.62)
        break
      case 1: // Bottle caps
        tap(0, 940)
        tap(0.046, 1230, 0.74)
        tap(0.094, 980, 0.5)
        break
      case 2: // Straws
        tap(0, 720, 0.75)
        pop(0.016, 570, 0.52)
        break
      case 3: // Tape
        rustle(0, 0.15, 5400)
        tap(0.107, 680, 0.86)
        break
      case 4: // Cardboard
        tap(0, 192)
        rustle(0, 0.18, 1360)
        break
      case 5: // Wooden sticks
        tap(0, 536)
        tap(0.05, 665, 0.84)
        break
      case 6: // Cord
        rustle(0, 0.19, 2230)
        tap(0.078, 325, 0.66)
        break
      case 7: // Clothes pegs
        tap(0, 680, 0.62)
        tap(0.073, 435)
        break
      case 8: // Plastic bottle
        pop(0, 255)
        rustle(0.024, 0.15, 3880, 0.67)
        break
      case 9: // Paper cup
        tap(0, 407)
        pop(0.034, 395, 0.48)
        break
      case 10: // Towel
        rustle(0, 0.215, 1100, 1.15)
        tap(0, 181, 0.58)
        break
      case 11: // Plastic sheet
        rustle(0, 0.115, 3100)
        rustle(0.07, 0.12, 4550, 0.68)
        break
      case 12: // Cardboard tube
        tap(0, 300)
        voice(0, 0.24, 0.18, 0.005, 330, 178, 'sine')
        break
      case 13: // Ball
        pop(0, 264)
        pop(0.121, 354, 0.52)
        break
      case 14: // Sponge
        rustle(0, 0.18, 1410, 0.64)
        pop(0, 348, 0.7)
        break
      case 15: // Paper
      case 16: // Crumpled paper
        tap(0, 602, 0.48)
        rustle(0, 0.126, 3510)
        rustle(0.06, 0.18, 2820, 0.76)
        break
      case 17:
      case 18:
      case 19: {
        // A larger brass weight rings lower.
        const hz = 720 - 110 * (id - 17)
        tap(0, hz * 0.54, 0.72)
        voice(0, 0.26, 0.1, 0.002, hz * 2.72, hz * 2.63, 'sine')
        break
      }
      case 20:
      case 21:
      case 22:
        rustle(0, 0.17, 3400, 0.7)
        rustle(0.048, 0.21, 2150, 0.52)
        break
      case 23:
      case 24:
      case 25:
        rustle(0, 0.15, 1840, 0.58)
        pop(0, 164 + (id - 23) * 72, 0.64)
        break
      case 26: // Fitting a rubber band
        tap(0, 493, 0.48)
        voice(0.024, 0.16, 0.1, 0.003, 286, 162, 'triangle')
        break
    }
  }
  switch (scene) {
    case 'releaseBand':
      voice(0, 0.24, 0.13, 0.006, 332, 91, 'triangle')
      voice(0.065, 0.29, 0.12, 0.07, 2990, 720, 'noise')
      break
    case 'water':
      voice(0, 0.37, 0.17, 0.037, 980, 2100, 'grains')
      pop(0.051, 384, 0.44)
      break
    case 'rolling':
      // The sparse grains lose most of their energy in this low band.
      // Keep the rolling texture audible between the two contact sounds.
      voice(0, 0.58, 0.48, 0.038, 780, 365, 'grains', 0.19)
      break
    case 'islandWin':
      pop(0, 610, 0.75)
      tap(0.12, 1480, 0.55)
      break
    case 'islandMiss':
      rustle(0, 0.19, 720, 0.5)
      tap(0.09, 244, 0.45)
      break
    case 'L01': // The loaded trolley rolls over the boards.
      voice(0.34, 3.66, 0.24, 0.55, 950, 668, 'grains', 2.34)
      for (let i = 0; i < 10; i++) {
        const t = 0.37 + i * 0.36
        tap(t + 0.04, 250, 0.23)
        tap(t + 0.22, i % 2 ? 387 : 330, 0.45)
      }
      break
    case 'L02': // Pull away, pass the viewer and brake
      toot(0.35)
      voice(0.52, 1.68, 0.15, 1.16, 87, 285, 'triangle')
      voice(2.16, 1.72, 0.15, 0.25, 228, 75, 'triangle')
      rustle(0.74, 1.5, 1100, 0.56)
      rustle(2.04, 1.68, 910, 0.66)
      toot(3.48)
      toot(3.71)
      break
    case 'L03': // Wheels passing over successive planks
      rustle(0.35, 3.12, 860, 0.8)
      for (const t of [0.95, 1.33, 1.58, 1.8, 2.01, 2.23, 2.48, 2.86]) {
        tap(t, 208, 0.77)
        tap(t + 0.085, 325, 0.55)
      }
      toot(3.12)
      break
    case 'L04': // Rain on the roof and drops hitting the puddles
      voice(0.21, 3.56, 0.073, 0.34, 3400, 2720, 'noise', 2.6)
      voice(0.28, 3.4, 0.28, 0.3, 1180, 2210, 'grains', 2.6)
      for (let i = 0; i < 6; i++) {
        pop(0.94 + i * 0.51, 470 + Math.random() * 390, 0.28)
      }
      break
    case 'L05':
      voice(0.28, 0.72, 0.093, 0.32, 210, 570, 'triangle')
      rustle(0.29, 1.04, 1430, 0.58)
      rustle(1, 1.24, 1940, 0.63)
      voice(2.19, 0.6, 0.095, 0.12, 546, 134, 'triangle', 0.25)
      tap(2.71, 238)
      tap(2.96, 284, 0.56)
      break
    case 'L06':
      for (let i = 0; i < 4; i++) tap(0.3 + i * 0.24, 270 + i * 58, 0.48)
      for (const t of [1.35, 1.57, 2.56, 2.79, 3.12]) {
        voice(t, 0.105, 0.082, 0.045, 1510, 2780, 'sine')
        voice(t + 0.069, 0.101, 0.074, 0.017, 2310, 1280, 'sine')
      }
      break
    case 'L07': // Four showers of caps as the tube tips back and forth
      for (let i = 0; i < 4; i++) {
        const t = 0.25 + i * 0.8
        voice(t, 0.81, 0.62, 0.22, 2780, 1430, 'grains', 0.15)
        voice(t + 0.095, 0.68, 0.48, 0.31, 960, 2410, 'grains', 0.09)
        tap(t + 0.55, 710, 0.3)
      }
      break
    case 'L08': {
      // Roll faster down the slope, slow on the cloth, land in the box
      const t = 0.32
      tap(t, 585, 0.42)
      voice(t + 0.11, rollTime.cloth - 0.11, 0.19, 1.49, 210, 910)
      voice(t + 0.11, rollTime.cloth - 0.11, 0.59, 1.24, 390, 880, 'grains', 0.21)
      tap(t + rollTime.cloth, 360, 0.56)
      voice(t + rollTime.cloth, rollTime.leave - rollTime.cloth, 0.17, 0.08, 782, 245, 'noise', 0.21)
      tap(t + rollTime.land, 236)
      pop(t + rollTime.land + 0.1, 426, 0.8)
      break
    }
    case 'L09':
      rustle(0.22, 1, 2600)
      for (let i = 0; i < 4; i++) {
        tap(1.04 + i * 0.725, 470, 0.79)
        tap(1.28 + i * 0.725, 306, 0.83)
      }
      // Short, overlapping hand claps at the end of the dance.
      for (let i = 0; i < 22; i++)
        voice(3.43 + (i + Math.random()) * 0.036, 0.15, 0.16, 0.006, 1200 + Math.random() * 1200, 650)
      break
    case 'L10': // Little waves against the rocking hull
      voice(0.24, 4.18, 0.066, 0.5, 626, 980, 'noise', 2.78)
      for (let i = 0; i < 4; i++) {
        const t = 0.25 + i * 1.1
        rustle(t, 1.24, 1140 + Math.random() * 390, 0.63)
        voice(t + 0.33, 0.71, 0.48, 0.23, 2050, 890, 'grains')
        pop(t + 0.48, 325 + Math.random() * 205, 0.32)
        if (i % 2) pop(t + 0.62, 559, 0.24)
      }
      break
    // L11 uses the grip and landing events, because the child chooses when to let go.
  }
}
