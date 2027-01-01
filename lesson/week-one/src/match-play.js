import { local, english } from './hunt-language.js'
import cart from '../art/play/cart.webp'
import { $, $$, icon, btn, on, clamp, reduced } from './dom.js'
import materialPhotos from '../art/play/build-craft.webp'
import props from '../art/play/build-props.webp'
import settings from '../art/play/build-scene.webp'
import { cutouts } from './build-art.js'
import { optionSample as sample } from './island-art.js'
import { materials } from './island-levels.js'
import { mapButton, badges, showIsland } from './island-map.js'
import { describeLab, operateLab } from './island-play.js'
import { compareRuns } from './island-compare.js'
import { buildScene, placementTest, traceFor } from './build-scenes.js'
import { buildSounds } from './build-sounds.js'
import { controlGrabber } from './grabber.js'
import { runMotion, wheelTravel } from './build-motion.js'
import { place, rounds, tryPart, gripResult, changeLevel, retest } from './matching.js'

// Share the same local photos between the cards, the drag and the assembly.
const sheets = `<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
  <image id="mSupplies" width="1254" height="1254" href="${materialPhotos}"/>
  <image id="mProps" width="1254" height="1254" href="${props}"/>
  <image id="mSettings" width="1536" height="1024" href="${settings}"/>
  ${cutouts}
</defs></svg>`
const snapDelay = 180
const steadyRadius = 6
const center = (el) => {
  const rect = el.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}
const star = (lit) => `<span class="${lit ? 'lit' : ''}">${icon('Star', 32)}</span>`
const score = (count, total) => local('已放好 {n} 件，共 {total} 件',{n:count,total})
const prompt = (round, done) => {
  const mark =
    done && round.code === 'L11'
      ? icon('Hand', 24) + icon('CircleCheck', 24)
      : icon(done ? 'CircleCheck' : 'Hand', 24)
  return `${mark}<span>${done ? round.success : round.instruction}</span>`
}
const parked = `<span class="mParked">${icon('Check', 28)}</span>`
const remaining = (part, row) => part.sites.filter((key) => !row.includes(key)).length
const units = { 1: '個', 2: '支', 3: '段', 5: '支', 8: '個', 9: '個', 12: '個', 14: '塊' }
const more = (part, left) => `還有 ${left} ${units[part.id]}${part.name}。`
const describe = (part, left) => part.use + (part.sites.length > 1 ? '。' + more(part, left) : '')
function card(part, row, level) {
  const left = remaining(part, row)
  if (!left) return parked
  const name = level?.kind === 'bridge' ? local(part.name) : part.name
  const hint = level?.kind === 'bridge' && english()
    ? local('組裝{title}。還有 {n} 件。',{title:local(level.name),n:left}) : describe(part,left)
  return `<button type="button" class="mPiece" data-piece="${part.id}" aria-label="${name}" aria-description="${hint}" aria-pressed="false">
    ${sample(part.id)}<b>${name}</b>
    ${part.sites.length > 1 ? `<span class="mLeft" aria-hidden="true">×${left}</span>` : ''}
  </button>`
}
const win = (next, level, needsGrip = false) => `<div class="mWin">
  ${btn('mReplay', level || next === 11 ? local('重新組裝') : '再玩一次', 'RotateCcw', level ? 'only pale' : 'pale')}
  ${level ? btn('mRetest', level.choices.length === 1 ? '再射一次' : local('換材料'), level.choices.length === 1 ? 'Target' : 'RefreshCw', 'pale') : ''}
  ${next ? btn('mRound', local('下一關'), 'ArrowRight', 'fill', next, needsGrip ? 'disabled' : '') : btn('mMap', local('關卡地圖'), 'Map', 'fill')}
</div>`

// Short bursts at the edges keep the finished experiment in view.
function celebrate(scene) {
  if (reduced() || !scene.animate || !scene.getAnimations) return
  scene.querySelector('.mPaperBurst')?.remove()
  const burst = document.createElement('span')
  burst.className = 'mPaperBurst'
  burst.setAttribute('aria-hidden', 'true')
  const colors = ['#ffcc37', '#00a789', '#f65f38', '#5596fc', '#ff88aa']
  const count = scene.dataset.build === 'L100' ? 40 : 16
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement('i')
    const sign = i % 2 ? -1 : 1
    const dx = sign * (0.05 + ((i * 31) % 33) / 100) * scene.clientWidth
    const dy = (0.38 + ((i * 23) % 44) / 100) * scene.clientHeight
    const flight = 690 + ((i * 62) % 310)
    confetti.style.background = colors[i % colors.length]
    confetti.style.left = i % 2 ? '95%' : '5%'
    const frames = Array.from({ length: 21 }, (_, index) => {
      const t = index / 20
      return {
        transform: `translate(${dx * t}px, ${dy * 4 * t * (t - 1)}px) rotate(${sign * 630 * t + i * 55}deg)`,
        opacity: Math.min(1, 5 * (1 - t)),
      }
    })
    burst.append(confetti)
    confetti.animate(frames, { duration: flight, delay: (i % 6) * 32, fill: 'both' })
  }
  scene.append(burst)
  Promise.allSettled(burst.getAnimations({ subtree: true }).map((a) => a.finished)).then(() => burst.remove())
}

export function playBoard(main, game, syncAddress) {
  // Mount the atlases once, including across replays and undo/redo.
  main.insertAdjacentHTML('beforebegin', sheets)
  const sounds = buildSounds()
  let drag,
    tongs,
    trial,
    transition,
    scoringGrip = false,
    picked,
    priorPrompt,
    suppressClick = false
  const change = (index, replay = false) => {
    game.commit(changeLevel(game.read(), index, replay))
  }
  function openMap() {
    suspend()
    showIsland(game.read(), (i) => change(i), syncAddress)
  }
  function navigation(index) {
    const notes=game.read().notes[index]
    return `<div class="mPlayTop">
      <div class="mRoundNav">
        ${btn('mRound', local('上一關'), 'ChevronLeft', 'only ghost', (index + rounds.length - 1) % rounds.length)}
        ${mapButton(index)}
        ${btn('mRound', local('下一關'), 'ChevronRight', 'only ghost', (index + 1) % rounds.length)}
      </div>
      ${sounds.available ? btn('mSound', local('音效'), 'Volume2', 'only mSound', '', `aria-pressed="${sounds.enabled}"`) : ''}
      ${notes.length?btn('mCompare',notes.length>1?local('比較試驗'):local('回看試驗'),'NotebookPen','mNoteBook'):''}
    </div>`
  }
  on(
    {
      mRound: (v) => change(+v),
      mMap: openMap,
      mCompare:()=>{
        const s=game.read()
        trial?.interrupt?.()
        compareRuns(rounds[s.index],s.notes[s.index])
      },
      mReplay: () => change(game.read().index, true),
      mRetest: () => {
        game.commit(retest(game.read()))
        $('.mLab[data-phase=aim], .mPiece', main)?.focus({ preventScroll: true })
      },
      mSound: (_, button) => {
        sounds.toggle()
        button.setAttribute('aria-pressed', String(sounds.enabled))
      },
    },
    main
  )

  function operate(demo) {
    const scene = $('.working[data-build]', main)
    if (scene.dataset.build === 'L11') {
      scene.insertAdjacentHTML(
        'beforeend',
        `<span class="mGripAgain" aria-hidden="true">${icon('RotateCcw', 20)}再夾一次</span>`
      )
      tongs = controlGrabber(scene, $('.mPrompt span', main), sounds, demo, reduced(), (success) => {
        // Preserve the live grip and real landing coordinates during scoring.
        scoringGrip = true
        try {
          game.commit(gripResult(game.read(), success))
          if (success) {
            $('.mWin .fill', main).disabled = false
            celebrate(scene)
            const meter = $('.mGameTitle .mStars, .mGameTitle .mRating', main)
            if (meter) meter.outerHTML = badges(game.read().best[10])
          }
        } finally {
          scoringGrip = false
        }
      })
    }
    if (!reduced()) {
      wheelTravel(scene)
      runMotion(scene)
    }
  }
  function render(cause) {
    if (scoringGrip) return
    const { index, matches } = game.read()
    const round = rounds[index]
    if (round.kind) return renderLab()
    const { name, parts, sites } = round
    const row = matches[index]
    const done = row.length === sites.length
    const next = (index + 1) % rounds.length
    const needsGrip = round.code === 'L11' && !game.read().trials[index]?.win
    const awarded = round.code === 'L11' && done && !needsGrip
    const scene = $('[data-build]', main)
    const key = row.at(-1)
    const part = parts.find((p) => p.sites.includes(key))
    const piece = part && $('[data-piece="' + part.id + '"]', main)
    // A placement changes one slot. Keep the background and other photo buttons
    // mounted so the next material can be picked up immediately.
    if (cause === 'edit' && piece && scene?.dataset.build === round.code) {
      scene.outerHTML = buildScene(round, row)
      $('[data-fitted][data-site="' + key + '"]', main).classList.add('justPlaced')
      const stars = $('.mStars', main)
      stars.setAttribute('aria-label', score(row.length, sites.length))
      stars.children[row.length - 1].classList.add('lit')
      const left = remaining(part, row)
      if (done) {
        $('.mPrompt', main).innerHTML = prompt(round, true)
        $('.mTray', main).outerHTML = win(next, null, needsGrip)
        operate(true)
      } else if (left) {
        $('.mLeft', piece).textContent = '×' + left
        piece.setAttribute('aria-description', describe(part, left))
        message(more(part, left))
        highlightPart(part.id)
      } else {
        piece.outerHTML = parked
        message(round.instruction)
      }
      sounds.play(part.id, done ? round.code : null)
      return
    }

    reset()
    sounds.prepare()
    const order = index % 2 ? [2, 0, 1] : [1, 2, 0]
    const demo = row.length || reduced() ? '' : `<span class="mDemo">${icon('Hand', 38)}</span>`
    main.innerHTML = `<section class="mPlay" aria-label="${name}">
      <img class="mStreet" draggable="false" src="${cart}" alt="">
      <div class="mTable">
        ${navigation(index)}
        <div class="mGameTitle"><h2>${name}</h2>
          ${awarded ? badges(game.read().best[index]) : `<div class="mStars" role="img" aria-label="${score(row.length, sites.length)}">${sites.map((_, i) => star(i < row.length)).join('')}</div>`}
        </div>
        <div class="mPrompt" role="status">${prompt(round, done)}</div>
        ${buildScene(round, row)}
        ${done ? win(next, null, needsGrip) : `<div class="mTray">${demo}${order.map((i) => card(parts[i], row)).join('')}</div>`}
      </div>
    </section>`
    if (demo) requestAnimationFrame(showExample)
    if (done) operate(false)
    if (done && cause === 'edit') sounds.play(null, round.code)
  }

  function renderLab(repeat = false) {
    const current = game.read()
    const { index, matches, trials } = current
    const level = rounds[index],
      row = matches[index],
      run = trials[index]
    const event = transition?.state === current ? transition : null
    transition = null
    reset()
    sounds.prepare()
    const lab = describeLab(level, row, run, repeat || event?.test)
    const { phase, label } = lab
    const make = phase === 'build',
      won = phase === 'won',
      busy = phase === 'test'
    const tray = make
      ? level.parts.map((part) => card(part, row, level))
      : level.choices.map(
          (id) =>
            `<button type="button" class="mPiece ${run?.id === id ? 'mCurrent' : ''}" data-piece="${id}" aria-label="${level.kind === 'bridge' ? local(materials[id]) : materials[id]}" aria-pressed="false" ${busy ? 'disabled' : ''}>
      ${sample(id)}<b>${level.kind === 'bridge' ? local(materials[id]) : materials[id]}</b></button>`
        )
    const demo =
      !reduced() && ((make && !row.length) || phase === 'choose')
        ? `<span class="mDemo">${icon('Hand', 38)}</span>`
        : ''
    const dots = `<div class="mBuildDots" role="img" aria-label="${score(row.length, level.sites.length)}">${level.sites.map((_, i) => `<i class="${i < row.length ? 'filled' : ''}"></i>`).join('')}</div>`
    const earned = won ? Math.max(1, 3 - run.misses) : 0
    main.innerHTML = `<section class="mPlay mExpedition" ${level.kind==='bridge' ? 'data-dd365-follow-language lang="'+(english()?'en':'zh-HK')+'"' : ''} data-step="${phase}" aria-label="${local(level.name)}">
      <img class="mStreet" draggable="false" src="${cart}" alt="">
      <div class="mTable">
        ${navigation(index)}
        <div class="mGameTitle"><h2>${local(level.name)}</h2>${make ? dots : badges(earned)}</div>
        <div class="mPrompt" role="status" aria-live="polite">${icon(won ? 'CircleCheck' : busy ? 'Eye' : phase === 'retry' ? 'RotateCcw' : 'Hand', 24)}<span>${label}</span></div>
        ${lab.scene}
        ${won ? win((index + 1) % rounds.length, level) : `<div class="mTray" data-count="${tray.length}">${demo}${tray.join('')}</div>`}
      </div>
    </section>`
    const scene = $('.mBuild', main)
    if (demo) requestAnimationFrame(showExample)
    if (event?.id != null) sounds.play(event.id)
    if (event?.key) $('[data-site="' + event.key + '"]', scene)?.classList.add('justPlaced')
    if (phase === 'aim' && event) scene.focus({ preventScroll: true })
    trial = operateLab(
      lab,
      level,
      run,
      scene,
      message,
      sounds,
      reduced(),
      (pull) => {
        const state = tryPart(current, run.id, pull)
        transition = { state, test: true }
        game.commit(state)
      },
      () => {
        if (!scene.isConnected || game.read() !== current) return
        trial = null
        renderLab()
        sounds.play(null, run.win ? 'islandWin' : 'islandMiss')
        if (run.win) {
          celebrate($('.mLab', main))
          $('.mWin .fill', main)?.focus({ preventScroll: true })
        } else if (level.flight) $('.mLab', main)?.focus({ preventScroll: true })
        else $('.mPiece', main)?.focus({ preventScroll: true })
      },
      event?.keyboard
    )
  }
  function showExample() {
    const hand = $('.mDemo', main)
    if (!hand) return
    const first = $('.mLeft', main)?.parentElement || $('.mPiece', main)
    const outline = $(traceFor(first.dataset.piece), main)
    if (!outline) return
    const tray = center(hand.parentElement)
    const offset = ({ x, y }) => `translate(${x - tray.x}px, ${y - tray.y + 8}px)`
    hand.style.setProperty('--from', offset(center($('.mSample', first))))
    hand.style.setProperty('--to', offset(center(outline)))
  }

  // The drop target receives keyboard focus. Its name must describe the
  // current action, including when replacing a failed material.
  function message(text) {
    const el = $('.mPrompt span', main)
    const scene = $('.mBuild', main)
    if (el && el.textContent !== text) el.textContent = text
    if (scene && scene.getAttribute('aria-label') !== text) scene.setAttribute('aria-label', text)
  }
  function cancel() {
    if (drag) {
      const active = drag
      drag = null
      clearTimeout(active.snap)
      cancelAnimationFrame(active.release)
      active.ghost?.remove()
      if (active.el.hasPointerCapture(active.pointer)) active.el.releasePointerCapture(active.pointer)
    }
    if (picked != null && priorPrompt) message(priorPrompt)
    picked = null
    priorPrompt = null
    for (const el of $$('.mPlay .aim, .mPlay .hint, .mTrace.chosen', main))
      el.classList.remove('aim', 'hint', 'chosen')
    for (const el of $$('.mPiece[aria-pressed=true]', main)) el.setAttribute('aria-pressed', 'false')
  }
  function suspend() {
    cancel()
    tongs?.interrupt()
    trial?.interrupt()
    sounds.stop()
  }
  function reset() {
    tongs?.dispose()
    tongs = null
    trial?.dispose()
    trial = null
    suspend()
  }
  function highlightPart(id) {
    for (const part of $$(traceFor(id), main)) part.classList.add('chosen')
  }
  function pick(el, keyboard = false) {
    cancel()
    $('.mDemo', main)?.remove()
    $('.mSettling', main)?.remove()
    picked = +el.dataset.piece
    el.setAttribute('aria-pressed', 'true')
    highlightPart(picked)
    priorPrompt = $('.mPrompt span', main).textContent
    const name = el.getAttribute('aria-label')
    message(local(keyboard ? '已拿起{name}，按空白鍵放下。' : '把{name}拖到綠色虛線內。', {name}))
    sounds.unlock()
  }
  function drop(target, keyboard = false) {
    const id = picked,
      current = game.read()
    const level = rounds[current.index]
    const choice = target?.dataset.site === 'choice'
    const result = target?.matches(traceFor(id))
      ? choice
        ? tryPart(current, id)
        : place(current, target.dataset.site)
      : current
    cancel()
    if (result !== current) {
      if (level.kind) transition = { state: result, id, keyboard, key: target.dataset.site, test: choice && !level.flight }
      game.commit(result)
      if (keyboard && !(level.kind && choice))
        ($('[data-piece="' + id + '"]', main) || $('.mPiece, .working[data-build=L11], .mWin .fill', main))?.focus({
          preventScroll: true,
        })
    } else {
      $('[data-build]', main).classList.add('hint')
      highlightPart(id)
      message(local('再試一次，找找綠色虛線。'))
      if (keyboard) $('[data-piece="' + id + '"]', main)?.focus({ preventScroll: true })
    }
  }

  function targetAt(x, y) {
    drag.test ??= placementTest(drag.scene, picked, drag.margin)
    return drag.test(x, y)
  }
  function follow() {
    const active = drag
    const { ghost, size, x, y } = active
    const target = targetAt(x, y)
    ghost.style.transform = `translate3d(${x - size / 2}px, ${y - size / 2}px, 0)`
    if (active.target !== target) {
      clearTimeout(active.snap)
      active.snap = null
      active.target?.classList.remove('aim')
      target?.classList.add('aim')
      ghost.classList.toggle('onPart', !!target)
      active.target = target
    }
    // A child can let go immediately, or rest the material on its outline.
    // Keep restarting the short pause while travelling along a long part.
    if (!target || !active.moved) return
    if (active.snap && Math.hypot(active.anchorX - x, active.anchorY - y) <= steadyRadius) return
    clearTimeout(active.snap)
    active.anchorX = x
    active.anchorY = y
    active.snap = setTimeout(() => {
      active.snap = null
      if (drag === active && !active.release && target.isConnected && targetAt(active.x, active.y) === target)
        finish(active.x, active.y)
    }, snapDelay)
  }
  function returnToCard(x, y) {
    const { ghost, size, origin } = drag
    if (reduced() || !ghost.animate) return
    const move = (cx, cy) => `translate3d(${cx - size / 2}px, ${cy - size / 2}px, 0)`
    ghost.className = 'mSettling'
    const motion = ghost.animate(
      [
        { transform: move(x, y), opacity: 1 },
        { transform: move(origin.x, origin.y) + ' scale(0.88)', opacity: 0 },
      ],
      { duration: 155, easing: 'ease-out', fill: 'forwards' }
    )
    motion.onfinish = motion.oncancel = () => ghost.remove()
    drag.ghost = null
  }
  function finish(x, y) {
    suppressClick = true
    if (!drag.moved && Math.hypot(x - drag.startX, y - drag.startY) < 4) return cancel()
    const target = targetAt(x, y)
    if (!target) returnToCard(x, y)
    drop(target)
  }
  // Refresh paths after rotation, a split-screen resize or browser chrome changes.
  function invalidate() {
    if (!drag) return
    drag.test = null
    follow()
  }
  new ResizeObserver(() => {
    invalidate()
    showExample()
    const scene = $('.working[data-build]', main)
    if (scene) wheelTravel(scene)
  }).observe(main)
  window.addEventListener('resize', invalidate)
  window.addEventListener('scroll', invalidate, { passive: true })
  main.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return
    suppressClick = false
    const el = e.target.closest('[data-piece]')
    if (!el || el.disabled) return
    e.preventDefault()
    const scene = $('[data-build]', main)
    const bounds = scene.getBoundingClientRect()
    const img = $('.mSample', el)
    const r = img.getBoundingClientRect()
    const touch = e.pointerType === 'touch'
    const size = clamp(Math.min(r.width, r.height, bounds.height * 0.39), touch ? 60 : 50, 98)
    const margin = touch ? clamp(bounds.height * 0.06, 10, 15) : 6
    const test = placementTest(scene, el.dataset.piece, margin)
    const x = e.clientX,
      y = e.clientY
    const ghost = document.createElement('span')
    ghost.className = 'mCarried'
    ghost.style.width = size + 'px'
    ghost.setAttribute('aria-hidden', 'true')
    ghost.innerHTML = sample(+el.dataset.piece, true) + icon('Check', 24)
    // Some iOS web views only grant audio activation in the native touchend.
    // Keep the listener on the original card even if it has just been fitted.
    if (touch) el.addEventListener('touchend', sounds.unlock, { once: true, passive: true })
    pick(el)
    drag = {
      el,
      pointer: e.pointerId,
      mouse: e.pointerType === 'mouse',
      scene,
      test,
      margin,
      size,
      ghost,
      origin: { x: r.left + r.width / 2, y: r.top + r.height / 2 },
      x,
      y,
      startX: x,
      startY: y,
      moved: false,
    }
    try {
      el.setPointerCapture(e.pointerId)
    } catch {}
    main.append(ghost)
    follow()
  })
  // An embedded browser may lose capture and report buttons=0 without an
  // up event. Give a normal release or cancellation priority for one frame.
  function releaseFallback(e) {
    const active = drag
    if (!active?.mouse || active.pointer !== e.pointerId || e.buttons & 1 || active.release) return
    const noPoint = e.type === 'lostpointercapture' && !e.clientX && !e.clientY
    const x = noPoint ? active.x : e.clientX
    const y = noPoint ? active.y : e.clientY
    active.release = requestAnimationFrame(() => {
      if (drag === active) finish(x, y)
    })
  }
  window.addEventListener('lostpointercapture', releaseFallback, true)
  window.addEventListener(
    'pointermove',
    (e) => {
      if (drag?.pointer !== e.pointerId) return
      if (drag.mouse && !(e.buttons & 1)) return releaseFallback(e)
      if (drag.release) {
        cancelAnimationFrame(drag.release)
        drag.release = null
      }
      drag.x = e.clientX
      drag.y = e.clientY
      if (!drag.moved) drag.moved = Math.hypot(drag.x - drag.startX, drag.y - drag.startY) >= 4
      follow()
    },
    true
  )
  window.addEventListener(
    'pointerup',
    (e) => {
      if (drag?.pointer === e.pointerId) finish(e.clientX, e.clientY)
    },
    true
  )
  window.addEventListener(
    'mouseup',
    (e) => {
      if (drag?.mouse && e.button === 0) finish(e.clientX, e.clientY)
    },
    true
  )
  window.addEventListener(
    'pointercancel',
    (e) => {
      if (drag?.pointer === e.pointerId) cancel()
    },
    true
  )
  window.addEventListener('blur', suspend)
  window.addEventListener('pagehide', suspend)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) suspend()
  })
  // A compatibility click after the last touch must not replay the freshly
  // built object, skip a level, or press a button that just appeared.
  // A first tap can have detail 0, just like an Enter key activation.
  const pointerClick = (e) => e.detail > 0 || !!e.pointerType
  main.addEventListener(
    'click',
    (e) => {
      if (drag?.mouse && pointerClick(e) && e.button === 0) finish(e.clientX, e.clientY)
      if (suppressClick && pointerClick(e)) {
        e.preventDefault()
        e.stopImmediatePropagation()
      }
      suppressClick = false
    },
    true
  )
  // Native keyboard and assistive activation mirrors dragging without a separate form.
  main.addEventListener('click', (e) => {
    const built = e.target.closest('[data-build].working')
    if (built) {
      if (tongs) return
      if (built.classList.contains('mLab')) return renderLab(true)
      sounds.stop()
      sounds.play(null, built.dataset.build)
      for (const animation of built.getAnimations({ subtree: true })) {
        animation.currentTime = 0
        animation.play()
      }
      return
    }
    if (pointerClick(e) || drag) return
    const el = e.target.closest('[data-piece]'),
      slot = e.target.closest('[data-build]')
    if (el) {
      pick(el, true)
      $('[data-build]', main).focus({ preventScroll: true })
    } else if (slot && picked != null) drop($(traceFor(picked), slot), true)
  })
  main.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const origin = !drag && picked != null && $('[data-piece="' + picked + '"]', main)
      cancel()
      if (origin) origin.focus({ preventScroll: true })
    }
  })
  return { render, reset, openMap }
}
