import { keeps, keptChanged } from '../../kept.mjs'
// icons: ShoppingBasket Backpack Truck Construction Umbrella Package Castle Theater Ship Grab Scan Search Check CircleHelp Speech MessageSquareText Presentation ArrowBigUpDash MousePointerClick CirclePlus Speech PackageOpen TreeDeciduous ArrowRightLeft Boxes HandHeart ListTree Layers2 Boxes Shapes TestTube2 RefreshCw BookImage
import { newGame, readGame, rounds } from './matching.js'
import { downloadReceipt } from '../../first-five/src/download-receipt.js'
import { playBoard } from './match-play.js'
import cart from '../art/play/cart.webp'
import { followCode } from './local-studio.js'
import { $, $$, btn, icon, on, panel, esc, clamp, confirmBox, goTop, tell } from './dom.js'
import {
  studioHead,
  takePhoto,
  takeVoice,
  readProject,
  writeProject,
  checkPhotos,
  timeline,
} from './local-studio.js'
import {
  kit,
  imageOf,
  kitReady,
  mapCard,
  objectCard,
  savePicture,
  forget,
  resultNames,
} from './trade-prints.js'
import {
  missions,
  inventionCode,
  calls,
  goods,
  properties,
  prompts,
  basket,
  task,
  audit,
  parseBasket,
  newItem,
  fromKit,
  connect,
  info,
  stock,
  slot,
  changeObject,
  changeRole,
  dropObject,
  nextID,
  changedProof,
  MAX_ROLE,
  MAX_GOODS,
  MAX_PER,
} from './market.js'

// L12 remains the custom mission's internal work-file ID. Its teacher
// link is now LAB so L01 to L100 form a continuous route for children.
const entry=location.hash.slice(1).toUpperCase()
const loaded=Math.max(0,rounds.findIndex(m=>m.code===entry))
const inventionCodes = missions.map(inventionCode)
const missionIndex=inventionCodes.indexOf(entry)
let mode = missionIndex>0?'map':missionIndex===0?'easy':'play',
  selection = 0,
  without = 0,
  ready = false,
  lastScene = '',
  dragging = null,
  ignoreNext = false,
  pendingFocus = 0
const fileReceipt=downloadReceipt('project')
const game = timeline(newGame(loaded), (_, cause) => {
    if (cause !== 'saved') keptChanged()
    fileReceipt.change(game.dirty()||project.dirty())
    if (cause !== 'saved') render(cause)
  }),
  active = () => (mode === 'play' ? game : project),
  project = timeline(basket(mode === 'map' ? missionIndex : 0), (s, cause) => {
    if (cause !== 'saved') keptChanged()
    fileReceipt.change(game.dirty()||project.dirty())
    if (cause !== 'saved') render()
  }),
  read = project.read
const selected = () => stock(read(), selection)
const bar = (a, n, ic, cl = '', v = '', attrs = '') => btn(a, n, ic, 'only ' + cl, v, attrs)
const article = (act, v, name, html, cls = '', attrs = '') =>
  `<button type="button" class="${cls}" data-w="${act}" data-v="${esc(v)}" aria-label="${esc(name)}" ${attrs}>${html}</button>`
const picture = (x, c = '') => `<img class="${c}" src="${imageOf(x)}" draggable="false" alt="${esc(x.name)}">`
// Only disambiguate duplicates. Keep the original name in work files and cards.
const itemLabel = (s, item) => s.items.some((x) => x.id !== item.id && x.name === item.name)
  ? item.name + '（' + (s.items.indexOf(item) + 1) + ' 號）'
  : item.name
const field = (k, label, v, n, ph = '', more = false) =>
  `<label class="mField"><span>${label} <small>最多 ${n} 字</small></span>${more ? `<textarea maxlength="${n}" id="${k}" placeholder="${esc(ph)}">${esc(v)}</textarea>` : `<input id="${k}" autocomplete="off" maxlength="${n}" value="${esc(v)}" placeholder="${esc(ph)}">`}</label>`
const footName = (e) => e?.closest('dialog')
const code = () => {
  if ($('.mIsland[open]')) return 'MAP'
  if(mode==='play')return rounds[game.read().index].code
  if(mode!=='map')return 'SHOW'
  return inventionCodes[missions.indexOf(info(read()))]||'LAB'
}
// Render every level immediately. When children skip ahead quickly, keep
// WebKit's history write limit from interrupting the surrounding classroom.
let recentWrites = [], pendingWrite
function syncAddress() {
  const scene = code()
  if (scene === lastScene) return
  lastScene = scene
  clearTimeout(pendingWrite)
  const previous = location.hash
  if (previous === '#' + scene) return
  const write = () => {
    // A new classroom link or the map may have taken over in the meantime.
    if (location.hash !== previous || code() !== scene) return
    try {
      history.replaceState(history.state, '', '#' + scene)
      recentWrites.push(performance.now())
    } catch {}
  }
  // Keep ordinary taps synchronous. Only group writes during a burst.
  const now = performance.now()
  recentWrites = recentWrites.filter((time) => now - time < 1000)
  if (recentWrites.length >= 6) pendingWrite = setTimeout(write, 160)
  else write()
}
function move(where, scroll = true) {
  if (where === 'map' && !read().mission) {
    chooseMission()
    return
  }
  mode = where
  selection = without = 0
  render()
  if (scroll) goTop()
}
$('#app').innerHTML =
  studioHead(
    btn('mExplore','組裝闖關','Map','ghost')+
    btn('mShow','介紹物件','Camera','ghost')+
    btn('mMake','發明圖','Lightbulb','ghost')+
    bar('mUndo', '上一步', 'Undo2', 'ghost', '', 'disabled') +
      bar('mRedo', '下一步', 'Redo2', 'ghost', '', 'disabled') +
      btn('mFile', '檔案', 'FolderOpen', 'ghost'),
  ) + `<main id="mMain" aria-label="收買佬遊戲"><div class="mLoad">正在準備攤位…</div></main>`
const main = $('#mMain')
const board = playBoard(main, game, syncAddress)
main.closest('[data-dd365-work]')?.addEventListener('hunt-language', () => {
  if (mode === 'play') render()
})
function opening(s) {
  return `<section class="mHero">
 <div class="mIllustration"><img src="${cart}" draggable="false" alt="橘貓推着一輛載滿材料的小車上街。"></div>
 <div class="mPitch">
 ${btn('mPlay', '返回組裝遊戲', 'ArrowLeft', 'pale')}
 <div class="mEye"><i></i> SHOW &amp; TELL <i></i></div>
 <h2>收買<span>佬</span><b>！</b></h2>
 <p>拍下身邊的物件，<br>你能想出多少種用途？</p>
 <div class="mChoices">
 ${article('mGather', '', s.items.length ? '打開收集簿' : '拍照收集', `<i>${icon('Camera', 30)}</i><span><b>${s.items.length ? '打開收集簿' : '拍照收集'}</b><small>${s.items.length ? '已收 ' + s.items.length + ' 件' : '簡單　·　拍照介紹'}</small></span>${icon('ChevronRight', 23)}`, 'mEasy')}
 ${article('mMissions', '', s.mission ? '繼續任務' : '接任務', `<i>${icon('Lightbulb', 31)}</i><span><b>${s.mission ? '繼續任務' : '接任務'}</b><small>${esc(s.mission?.name || '進階　·　設計發明圖')}</small></span>${icon('ChevronRight', 23)}`, 'mHard')}
 </div>
 <button type="button" class="mIntroHelp" data-w="mHow">${icon('Play', 15)} 怎樣玩？</button>
 </div>
 </section>`
}
function menu(s) {
  return `<div class="mNav">${bar('mPlay', '返回組裝遊戲', 'ArrowLeft', 'ghost')}
 <div class="mModes">${[
   ['mGather', '收集簿', 'ShoppingBasket'],
   ['mMissions', '發明圖', 'Lightbulb'],
 ]
   .map(([a, l, ic], i) => btn(a, l, ic, 'ghost', '', `aria-pressed="${i === +(mode === 'map')}"`))
   .join('')}</div>
 <div class="mNavEnd">${mode === 'map' ? btn('mSwitch', '換任務', 'RefreshCw', 'ghost') : btn('mCall', '換口令', 'RefreshCw', 'ghost')}</div>
 </div>`
}
function collection(s) {
  const n = s.items.length,
    k = s.items.filter((l) => l.stamp).length
  return `<section class="mCallout">
 <div class="mBubble"><span>收買佬，收買佬…</span><h2>${esc(s.call)}！</h2></div>
 <div class="mGrab">${btn('mCamera', '拍攝物件', 'Camera', 'fill') + btn('mKit', '選用現成物件', 'Boxes')}</div></section>
 <div class="mHead"><div><h3>我的收藏 <b>${n}</b></h3>${n ? `<span>已介紹 ${k} 件</span>` : ''}</div>
 ${n ? btn('mPresent', '猜猜是甚麼', 'Presentation', 'mYellow') : ''}</div>
 ${
   n
     ? `<div class="mItemGrid">${s.items.map((j) => article('mItem', j.id, '介紹' + itemLabel(s, j), `<div>${picture(j)}${j.stamp ? `<i>${icon('Check', 19)} 已介紹</i>` : ''}${j.audio ? '<u>' + icon('Volume2', 20) + '</u>' : ''}</div><span>${esc(itemLabel(s, j))}<small>× ${j.count}</small></span>`, 'mPolaroid')).join('')}
 </div><div class="mLast">${btn('mMissions', s.mission ? '加入發明圖' : '帶着材料接任務', 'ArrowRight', 'pale')}</div>`
     : `<div class="mEmpty"><button type="button" data-w="mKit"><span>不方便拍照？試用這些物件。</span><div>${[1, 0, 9, 4, 5, 10].map((i) => `<img src="${kit[i]}" alt="${goods[i][0]}">`).join('')}</div></button></div>`
 }`
}
const roleTones = ['#096b62', '#285b91', '#924728', '#6a497b', '#94532b']
function storePanel(s, a) {
  return `<aside class="mShop"><div class="mStoreHead"><h3>材料箱 <small>${s.items.length}</small></h3>${bar('mQuick', '加材料', 'Plus', 'pale')}</div>
 <div class="mSmallCall">${without ? '選一件材料，看看移除後有甚麼影響。' : selection ? '再選擇要製作的部分。' : '選一件材料，再選擇它的用途。'}</div>
 <div class="mBins">${s.items
   .map((x) => {
     const used = a.spent.get(x.id) || 0
     return article(
       'mPick',
       x.id,
       '選' + itemLabel(s, x),
       `${picture(x)}<span>${esc(itemLabel(s, x))}</span><small>${used ? '用 ' + used + ' / ' + x.count : '× ' + x.count}</small>`,
       'mBin' + (used > x.count ? ' short' : '') + (without === x.id ? ' faded' : ''),
       `aria-pressed="${x.id === selection}" data-material="${x.id}"`,
     )
   })
   .join('')}
 ${s.items.length ? '' : `<button data-w="mKit" class="mBin mPreview"><img src="${kit[0]}" alt=""><span>選材料</span></button><button data-w="mCamera" class="mBin mPreview">${icon('Camera', 30)}<span>拍照</span></button>`}</div>
 ${selected() ? `<div class="mChooser">${btn('mItem', '更改名稱和數量', 'Pencil', 'ghost', selection)}${bar('mCancelPick', '取消選取', 'X', 'ghost')}</div>` : `<div class="mChooser">${btn('mCamera', '拍照', 'Camera', 'pale') + btn('mKit', '選材料', 'Boxes')}</div>`}
 </aside>`
}
function linkBox(s, l, r) {
  const x = stock(s, l.item),
    gone = l.item === without
  return article(
    'mLinkDetail',
    r.id + '-' + x.id,
    (gone ? '還原' : '修改') + itemLabel(s, x) + '與' + (r.name || r.hint) + '的關係',
    `<div>${picture(x)}<b>${esc(itemLabel(s, x))}<small>× ${l.n}</small></b></div><span>${gone ? '已移除' : l.why ? '因為' + esc(l.why) : '為何選用它？'}</span>`,
    'mRelation' + (gone ? ' gone' : ''),
  )
}
function branch(s, r, i) {
  const open = r.name.trim(),
    a = !!r.links.length,
    affected = r.links.some((l) => l.item === without)
  return `<div class="mBranch ${affected ? 'effect' : ''}" data-branch="${r.id}" style="--role:${roleTones[i]}">
 <div class="mJoin"></div>
 <div class="mFunction">
 ${article('mRole', r.id, open || r.hint, `<span>${esc(open || r.hint)}</span>${icon(selection ? 'Plus' : 'Pencil', 16)}`, 'mPurpose')}
 </div>
 <div class="mLinks">
 ${a ? '' : '<span class="mStub"></span>'}
 ${r.links.map((l) => linkBox(s, l, r)).join('')}
 ${r.links.length < MAX_PER ? article('mSupply', r.id, '加入材料至' + (open || r.hint), icon('Plus', 17) + (selection ? '用' + esc(selected().name) : a ? '加材料' : open ? '用甚麼製作？' : '構思一項功能'), a ? 'mMoreLink' : 'mFirstLink') : ''}
 </div></div>`
}
const roleName = (m, id) => {
  const r = m.roles.find((r) => r.id === id)
  return r.name || r.hint
}
function caption(s, a) {
  const m = s.mission
  if (without) {
    const x = stock(s, without)
    return `<b>暫時移除${esc(itemLabel(s, x))}</b><span>${a.affected.length ? esc(a.affected.map((r) => roleName(m, r)).join('、')) + ' 缺少材料。可以怎樣改進？' : '這件材料還未連接任何分支。'}</span>${btn('mPut', '放回', 'Undo2', 'pale')}`
  }
  if (selected())
    return `<b>${esc(selected().name)}有甚麼用途？</b><span>選一個分支，再說明理由。</span>${btn('mCancelPick', '取消', 'X', 'ghost')}`
  if (a.short.length) {
    const q = a.short[0]
    return `<b>${esc(stock(s, q.id).name)}不足</b><span>計劃用 ${q.need} 件，箱內有 ${q.have} 件。試用其他材料。</span>${btn('mItem', '核對數量', 'Search', 'pale', q.id)}`
  }
  if (a.missing.length)
    return `<b>還有 ${a.missing.length} 個部分</b><span>${esc(roleName(m, a.missing[0]))}${slot(s, a.missing[0]).name ? '可以用甚麼製作？' : ''}</span>${btn('mThink', '想一想', 'Lightbulb', 'ghost', a.missing[0])}`
  if (a.incomplete.length)
    return `<b>說明理由</b><span>這件物件有甚麼特點？</span>${btn('mLinkDetail', '補一句', 'Pencil', 'pale', a.incomplete[0].join('-'))}`
  return `<b>${m.proof.status ? resultNames[m.proof.status] : '材料已足夠'}</b><span>${m.proof.status && m.proof.note ? esc(m.proof.note) : '實物能發揮作用嗎？和同學試一試。'}</span>${btn('mTest', '試一試', 'TestTube2', 'fill')}`
}
function diagram(s) {
  const m = s.mission,
    a = audit(s, without)
  return `<div class="mMapHead">
 <div><h2>${esc(m.name)}</h2><p>${esc(info(s).ask)}</p></div>
 <div class="mMapOpts">${btn('mPull', '移除一件', 'Hand', '', '', a.used.length || without ? '' : 'disabled')}
 ${btn('mExport', '展示發明圖', 'Presentation', 'mYellow')}</div></div>
 <div class="mWork" data-count="${m.roles.length}">${storePanel(s, a)}
 <div class="mPaper ${selection ? 'picking' : ''}">
 ${m.code === 'L12' ? article('mTitle', '', '更改發明題目', icon('Lightbulb', 24) + esc(m.name) + icon('Pencil', 17), 'mGoal') : '<div class="mGoal">' + icon(info(s).ic, 26) + esc(m.name) + '</div>'}
 <div class="mBranches" style="--roles:${m.roles.length}">${m.roles.map((r, i) => branch(s, r, i)).join('')}</div>
 <div class="mCaption" role="status">${caption(s, a)}</div>
 <div class="mBranchTools">${btn('mNewRole', '加分支', 'Plus', 'ghost', '', m.roles.length >= MAX_ROLE ? 'disabled' : '')}
 ${btn('mTest', '實物測試', 'TestTube2', 'ghost')}${btn('mExplain', '介紹發明', 'Speech', 'ghost', '', '' + (m.roles.some((r) => r.links.length) ? '' : 'disabled'))}</div>
 </div></div>`
}
function render(cause) {
  if (!ready) return
  const s = read()
  if (mode === 'map' && !s.mission) mode = 'easy'
  if (!selected()) selection = 0
  if (!stock(s, without)) without = 0
  main.dataset.screen = mode
  for(const [k,active] of [['mExplore',mode==='play'],['mShow',mode==='easy'||mode==='home'],['mMake',mode==='map']]){
    $('[data-w='+k+']').setAttribute('aria-pressed',String(active))
  }
  if (mode === 'play') board.render(cause)
  else {
    board.reset()
    main.innerHTML =
      mode === 'home'
        ? opening(s)
        : `<div class="mScene">${menu(s)}${mode === 'map' ? diagram(s) : collection(s)}</div>`
  }
  $('[data-w=mUndo]').disabled = !active().back()
  $('[data-w=mRedo]').disabled = !active().forward()
  syncAddress()
  if (pendingFocus) {
    const el = $('[data-branch="' + pendingFocus + '"]')
    if (el && innerWidth < 760) el.scrollIntoView({ block: 'nearest' })
    pendingFocus = 0
  }
}

function chooseMission() {
  const s = read()
  const d = panel(
    '今天想製作甚麼？',
    `<p class="wminor">選一個任務，想想發明需要哪些功能。你可以使用已收集的物件。</p><div class="mMissionList">${missions.map(({ code, ic, name, ask }, i) => (i ? article('mMission', i, name, `<i>${icon(ic, 28)}</i><span><b>${name}</b><small>${ask}</small></span>`, '', `aria-pressed="${code === s.mission?.code}"`) : '')).join('')}</div>`,
    'mChooserDialog',
  )
  on(
    {
      mMission: async (v) => {
        const i = +v
        if (missions[i].code === s.mission?.code && i !== 11) {
          d.close()
          move('map')
          return
        }
        if (
          s.mission?.roles.some((r) => r.name || r.links.length) &&
          !(await confirmBox('開始新任務？', '材料和相片會保留。按「上一步」可還原原來的發明圖。', '換任務'))
        )
          return
        function begin(name) {
          d.close()
          mode = 'map'
          selection = without = 0
          project.commit({ ...s, mission: task(i, name) })
          goTop()
        }
        if (i !== 11) begin()
        else {
          const a = panel(
            '自己出題',
            field('mCustom', '想製作甚麼？', '', 22, '例如，帶小貓外出的背囊'),
            'mMini',
            btn('mGo', '開始', 'ArrowRight', 'fill'),
          )
          on(
            {
              mGo: () => {
                const n = $('#mCustom', a).value.trim()
                if (!n) return tell('請先寫出你想製作的物品。')
                a.close()
                begin(n)
              },
            },
            a,
          )
        }
      },
    },
    d,
  )
}
function renameTask() {
  const s = read(),
    m = s.mission
  if (m?.code !== 'L12') return
  const d = panel(
    '自己出題',
    field('mCustom', '想製作甚麼？', m.name === '自訂發明' ? '' : m.name, 22, '例如，帶小貓外出的背囊'),
    'mMini',
    btn('mGo', '選用這個題目', 'Check', 'fill'),
  )
  on(
    {
      mGo: () => {
        const n = $('#mCustom', d).value.trim()
        if (!n) return tell('請先寫出你想製作的物品。')
        if (n !== m.name) project.commit({ ...s, mission: changedProof({ ...m, name: n }) })
        d.close()
      },
    },
    d,
  )
}
function changeCall() {
  const d = panel(
    '這次想收集甚麼？',
    `<div class="mPills">${calls.map((n, i) => btn('mCallSelect', n, '', n === read().call ? 'pale' : '', i)).join('')}</div>${field('mChallenge', '也可以自訂口令', '', 32, '收集一件會反光的物件')}`,
    'mCallDialog',
    btn('mShuffle', '抽一個', 'RefreshCw') + btn('mCustomCall', '用我的口令', 'Check', 'fill'),
  )
  const use = (call) => {
    if (!call) return tell('請先寫出你想收集的物件。')
    d.close()
    project.commit({ ...read(), call })
  }
  on(
    {
      mCallSelect: (i) => use(calls[+i]),
      mShuffle: () => {
        const t = calls.filter((l) => l !== read().call)
        use(t[Math.floor(Math.random() * t.length)])
      },
      mCustomCall: () => use($('#mChallenge', d).value.trim()),
    },
    d,
  )
}
function allow() {
  if (read().items.length >= MAX_GOODS) {
    tell('每本收集簿最多可放 24 件物件。請先存檔，再移除一件物件。')
    return false
  }
  return true
}
const addItem = (x) => {
  const s = read()
  selection = mode === 'map' ? x.id : 0
  without = 0
  project.commit({ ...s, items: [...s.items, x] })
}
function capture(then) {
  if (!allow()) return
  takePhoto(
    (photo) => {
      const x = newItem(read(), { photo })
      addItem(x)
      if (then) {
        then(x)
        return
      }
      tell(mode === 'map' ? '已加入材料箱。請選擇分支。' : '已收集！按相片說故事，或再拍一件物件。')
    },
    { title: mode === 'easy' ? read().call : '加一件材料', confirm: '收下' },
  )
}
function samples(then) {
  if (!allow()) return
  const s = read(),
    chosen = new Set()
  const d = panel(
    then ? '選一件材料' : '材料店',
    `<p class="wminor">${then ? '為這個部分選一件材料。' : '再按一下可取消。想增加數量？先按「放入箱」，再回來選。相同物件會合併，沿用第一次的口令。'}</p>
 <div class="mKit">${goods.map(([name, count], i) => article('mSelectKit', i, name, `<img alt="" src="${kit[i]}"><span>${name}<small>×${count}</small></span><b>${icon('Check', 18)}</b>`, '', 'aria-pressed="false"')).join('')}</div>`,
    'mKitRoom',
    then
      ? ''
      : `<span class="mKitCount" aria-live="polite"></span>${btn('mAddBatch', '放入箱', 'ShoppingBasket', 'fill', '', 'disabled')}`,
  )
  function confirm() {
    let next = s,
      last, capped = false
    for (const i of chosen) {
      const x = next.items.find((z) => z.sample === i && z.name === goods[i][0])
      if (x) {
        if (!then) {
          const total = x.count + goods[i][1]
          if (total > 99) capped = true
          if (x.count < 99) next = changeObject(next, x.id, { count: Math.min(99, total) })
        }
        last = x
      } else {
        if (next.items.length >= MAX_GOODS) {
          tell('最多可放 24 件，請減少所選數量。')
          return
        }
        last = fromKit(next, i)
        next = { ...next, items: [...next.items, last] }
      }
    }
    if (!last) return
    selection = without = 0
    project.commit(next)
    d.close()
    if (capped) tell('每款最多 99 件，已保留 99 件。')
    if (then) then(last)
  }
  on(
    {
      mSelectKit: (v, b) => {
        const i = +v
        if (chosen.has(i)) chosen.delete(i)
        else chosen.add(i)
        if (then) {
          confirm()
          return
        }
        b.setAttribute('aria-pressed', chosen.has(i))
        $('.mKitCount', d).textContent = '已選 ' + chosen.size + ' 款'
        $('[data-w=mAddBatch]', d).disabled = !chosen.size
      },
      mAddBatch: confirm,
    },
    d,
  )
}
function quantity(key, n, label = '數量') {
  return `<div class="mQuantity"><span>${label} <small id="${key}Limit" aria-live="polite">1 至 99</small></span><div>${bar('mQty', '減一', 'Minus', 'ghost', -1)}<input aria-label="${label}" aria-describedby="${key}Limit" type="number" inputmode="numeric" min="1" max="99" value="${n}" id="${key}">${bar('mQty', '加一', 'Plus', 'ghost', 1)}</div></div>`
}
const qty = (k, d) => clamp(Math.floor(+$('#' + k, d).value || 1), 1, 99)
function watchQuantity(d, key) {
  const input = $('#' + key, d)
  const limit = $('#' + key + 'Limit', d)
  const update = () => {
    const n = qty(key, d)
    const clipped = input.valueAsNumber !== n
    limit.textContent = clipped ? '1 至 99，將改為 ' + n : '1 至 99'
    return clipped
  }
  input.addEventListener('input', update)
  return {
    step(v) {
      input.value = clamp(qty(key, d) + +v, 1, 99)
      update()
    },
    confirm() {
      if (update()) tell('數量已調整為 ' + qty(key, d) + '。')
    },
  }
}

function protectItemDraft(d, changed) {
  const leave = (e) => {
    if (!d.open || !changed()) return
    e.preventDefault()
    e.returnValue = true
  }
  window.addEventListener('beforeunload', leave)
  d.addEventListener('close', () => window.removeEventListener('beforeunload', leave), { once: true })
  const discard = async (e) => {
    if (!changed()) return
    e.preventDefault()
    e.stopImmediatePropagation()
    if (await confirmBox('放棄修改？', '關閉後會保留原來的物件。按「取消」可繼續編輯。', '放棄修改')) d.close()
  }
  d.addEventListener('cancel', discard)
  d.addEventListener('click', (e) => {
    if (e.target.closest('[data-w=wDismiss]')) return discard(e)
    if (e.target !== d) return
    const r = d.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) discard(e)
  }, true)
}

function itemPage(id) {
  const original = stock(read(), +id)
  if (!original) return
  const d = panel(
    '介紹一件寶物',
    `<div class="mObject">
 <div><div class="mPhotoWrap">${picture(original)}</div><p>${esc(original.call)}</p></div>
 <div>${field('mItemName', '它叫甚麼名字？', original.name, 16, '可以自己取名') + quantity('mNumber', original.count) + field('mNote', '有甚麼特點？', original.note, 96, '有甚麼用途？', true)}
 <div class="mAudio"></div><div class="mMiniRow">${btn('mRecord', '錄製介紹', 'Mic', 'pale') + bar('mErase', '刪除物件', 'Trash2', 'ghost')}</div>
 </div></div>`,
    'mObjectRoom',
    bar('mSinglePNG', '下載介紹卡', 'ImageDown') +
      btn('mShowOne', '讓同學猜', 'Presentation') +
      btn('mKeep', '保存', 'Check', 'fill'),
  )
  const amount = watchQuantity(d, 'mNumber')
  let audio = original.audio
  protectItemDraft(d, () =>
    $('#mItemName', d).value !== original.name || $('#mNote', d).value !== original.note ||
    $('#mNumber', d).valueAsNumber !== original.count || audio !== original.audio
  )
  function sound() {
    $('.mAudio', d).innerHTML = audio
      ? `<audio controls src="${audio}"></audio>${bar('mDropVoice', '刪除錄音', 'X', 'ghost')}`
      : ''
  }
  sound()
  function values() {
    return {
      ...original,
      name: $('#mItemName', d).value.trim() || original.name,
      count: qty('mNumber', d),
      note: $('#mNote', d).value.trim(),
      audio,
    }
  }
  function commit() {
    const x = values()
    if (['name', 'count', 'note', 'audio'].some((k) => x[k] !== original[k]))
      project.commit(changeObject(read(), x.id, x))
    d.close()
    amount.confirm()
  }
  on(
    {
      mQty: amount.step,
      mKeep: commit,
      mRecord: () => {
        $('audio', d)?.pause()
        takeVoice('介紹這件寶物', '這是甚麼？有甚麼特點？你會怎樣使用它？', 20, (v) => {
          audio = v
          sound()
        })
      },
      mDropVoice: () => {
        audio = ''
        sound()
      },
      mShowOne: () => {
        commit()
        present(+id)
      },
      mErase: async () => {
        if (await confirmBox('移除這件寶物？', '物件、錄音和發明圖上的相關連線都會移除。', '移走')) {
          if (selection === +id) selection = 0
          without = 0
          d.close()
          project.commit(dropObject(read(), +id))
        }
      },
      mSinglePNG: async () => {
        await savePicture(await objectCard(values()), '介紹卡')
        tell('介紹卡包含相片和文字，不含錄音。')
      },
    },
    d,
  )
}
function present(id = 0) {
  const items = read().items
  if (!items.length) return tell('先拍下物件，或在材料店選一件。')
  let n = id ? items.findIndex((x) => x.id === id) : 0,
    phase = 0,
    index = 0
  if (n < 0) n = 0
  const d = panel('猜猜是甚麼', '', 'mTheatre', btn('mReveal', '揭曉', 'Eye', 'fill'))
  const body = $('.wbody', d),
    foot = $('.wfoot', d)
  function draw() {
    const x = stock(read(), items[n].id)
    if (!x) return d.close()
    $('.whead h2', d).textContent = n + 1 + ' / ' + items.length + '　' + (phase ? '我的介紹' : '猜猜是甚麼')
    body.innerHTML = `<div class="mTalk ${phase ? 'known' : ''}"><div class="mZoom">${phase ? picture(x) : `<img src="${imageOf(x)}" alt="物件其中一部分" draggable="false" style="transform-origin:${[55, 33, 77][index % 3]}% ${[40, 65, 60][index % 3]}%">`}</div>
 <div><span>${esc(x.call)}</span><h3>${phase ? esc(x.name) : '你猜這是甚麼？'}</h3>
 ${phase ? `<p>${esc(x.note || '試說出它的特點。')}</p>${x.audio ? `<audio controls src="${x.audio}"></audio>` : ''}<div class="mAsk">${icon('Speech', 25)}${prompts[index % prompts.length]}</div>` : '<p>仔細觀察形狀、顏色和紋理。</p>'}</div></div>`
    foot.innerHTML = phase
      ? btn('mPeer', '換問題', 'RefreshCw') +
        btn('mStamp', x.stamp ? '已介紹' : '介紹完畢', 'CheckCheck', x.stamp ? 'pale' : 'fill') +
        btn('mForward', items.length === 1 ? '完成' : '下一件', 'ArrowRight')
      : btn('mDetail', '換個角度', 'Scan') + btn('mReveal', '揭曉', 'Eye', 'fill')
  }
  on(
    {
      mReveal: () => {
        phase = 1
        index = 0
        draw()
      },
      mDetail: () => {
        index++
        draw()
      },
      mPeer: () => {
        index++
        draw()
      },
      mStamp: () => {
        const x = stock(read(), items[n].id)
        if (x.stamp) return tell('已記錄。')
        project.commit(changeObject(read(), x.id, { stamp: true }))
        draw()
      },
      mForward: () => {
        if (items.length === 1) return d.close()
        n = (n + 1) % items.length
        phase = index = 0
        draw()
      },
    },
    d,
  )
  draw()
}

function editRole(id, start = false, then = null) {
  const s = read(),
    m = s.mission,
    old = slot(s, +id),
    n = old ? m.roles.indexOf(old) : m.roles.length
  if (!old && m.roles.length >= MAX_ROLE) return tell('發明圖最多放五個分支。')
  const hint = old?.hint || '還需要甚麼功能？',
    a = info(s).roles[n]
  const d = panel(
    old ? '構思這個部分' : '加一個分支',
    `<div class="mThink"><small>${esc(m.name)}</small><h3>${esc(hint)}</h3></div>
 ${field('mFunctionName', '我希望它能夠…', old?.name || '', 15, '寫一個動作，無須填寫材料名稱')}
 ${a ? `<details class="mHint" ${start ? 'open' : ''}><summary>${icon('Lightbulb', 19)} 顯示提示</summary><p>可以這樣說</p>${btn('mTryHint', a, 'Plus', 'pale')}</details>` : '<p class="wminor">例如，托住物件，或帶動另一個部分。</p>'}`,
    'mMini',
    (old && m.roles.length > 2 ? bar('mDeleteRole', '刪除分支', 'Trash2', 'ghost') : '') +
      btn('mRoleOK', then ? '選材料' : '加入圖中', 'Check', 'fill'),
  )
  const input = $('#mFunctionName', d)
  on(
    {
      mTryHint: () => {
        input.value = a
        input.focus()
      },
      mRoleOK: () => {
        const name = input.value.trim()
        if (!name) return tell('試寫出一項功能。')
        const k = old?.id || nextID(m.roles)
        const v = old
          ? changeRole(s, k, { name })
          : {
              ...s,
              mission: changedProof({
                ...m,
                roles: [...m.roles, { id: k, hint: '還需要甚麼功能？', name, links: [] }],
              }),
            }
        d.close()
        pendingFocus = k
        project.commit(v)
        then?.(k)
      },
      mDeleteRole: async () => {
        if (old.links.length && !(await confirmBox('刪除這個分支？', '材料會留在收集簿。', '刪除'))) return
        project.commit({ ...s, mission: changedProof({ ...m, roles: m.roles.filter((x) => x !== old) }) })
        d.close()
      },
    },
    d,
  )
}
function askMaterial(id) {
  const s = read()
  const r = slot(s, id)
  if (!r) return
  const d = panel(
    '用甚麼製作？',
    `<div class="mThink"><small>${esc(read().mission.name)}</small><h3>${esc(r.name)}</h3></div>
 <div class="mKit">${read()
   .items.map((x) =>
     article(
       'mMat',
       x.id,
       itemLabel(s, x),
       picture(x) + '<span>' + esc(itemLabel(s, x)) + '<small>×' + x.count + '</small></span>',
     ),
   )
   .join('')}</div>`,
    'mKitRoom',
    btn('mFromPhoto', '拍攝物件', 'Camera', 'fill') + btn('mFromSample', '選用現成物件', 'Boxes'),
  )
  const added = (x) => {
    if (x) relation(id, x.id)
  }
  on(
    {
      mMat: (v) => {
        d.close()
        relation(id, +v)
      },
      mFromPhoto: () => {
        d.close()
        capture(added)
      },
      mFromSample: () => {
        d.close()
        samples(added)
      },
    },
    d,
  )
}
function supply(id, item = selection, ask = false) {
  if (without) {
    without = 0
    render()
  }
  const r = slot(read(), id)
  if (!r) return
  const next = (rid) => (item ? relation(rid, item) : askMaterial(rid))
  if (!r.name) {
    editRole(id, ask, next)
    return
  }
  next(id)
}
function relation(id, item) {
  const s = read(),
    r = slot(s, id),
    x = stock(s, item),
    old = r?.links.find((l) => l.item === item)
  if (!x || !r) return
  if (r.links.length >= MAX_PER && !old)
    return tell('每個部分最多可連接四件材料。按已連接的材料即可移除連線。')
  if (without === item) {
    without = 0
    render()
    return
  }
  const used = (audit(s).spent.get(item) || 0) - (old?.n || 0),
    free = x.count - used
  const d = panel(
    '為何選用它？',
    `<div class="mThinkRow"><div>${picture(x)}<strong>${esc(itemLabel(s, x))}</strong></div>${icon('ArrowRight', 26)}<b>${esc(r.name)}</b></div>
 ${field('mWhy', '因為它…', old?.why || '', 44, '你認為它有甚麼特點？')}
 <div class="mPills mProps">${properties.map((n) => btn('mProp', n, '', '', n)).join('')}</div>
 ${quantity('mAmount', old?.n || 1, '這部分需要多少件？')}
 <div class="mFree" role="status"></div>
 <p class="mSentence" aria-live="polite"></p>
 ${old ? '' : '<p class="wminor">關閉只會取消這次連線。功能和材料會保留，可逐一復原。</p>'}`,
    'mMini mRelDialog',
    (old ? btn('mCut', '移除連線', 'Link2', 'ghost') : '') + btn('mConnect', '連接', 'Link', 'fill'),
  )
  const amount = watchQuantity(d, 'mAmount')
  const why = $('#mWhy', d)
  function readIt() {
    const n = qty('mAmount', d),
      note = $('.mFree', d)
    note.classList.toggle('short', n > free)
    note.textContent =
      n > free
        ? '還欠 ' + (n - free) + ' 件。可以先連線，再想想替代品。'
        : '一共有 ' + x.count + ' 件，其他部分已用 ' + used + ' 件。'
    $('.mSentence', d).textContent =
      x.name + '因為' + (why.value.trim() || '＿＿＿') + '，所以可以' + r.name + '。'
    $$('[data-w=mProp]', d).forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === why.value))
  }
  d.addEventListener('input', readIt)
  on(
    {
      mQty: (v) => {
        amount.step(v)
        readIt()
      },
      mProp: (v) => {
        why.value = v
        readIt()
      },
      mConnect: () => {
        if (!why.value.trim()) {
          why.focus()
          tell('選一個特點，或寫下自己的理由。')
          return
        }
        selection = without = 0
        pendingFocus = id
        d.close()
        project.commit(connect(s, id, item, why.value, qty('mAmount', d)))
        amount.confirm()
      },
      mCut: () => {
        d.close()
        without = selection = 0
        pendingFocus = id
        project.commit(changeRole(s, id, { links: r.links.filter((l) => l !== old) }))
      },
    },
    d,
  )
  readIt()
}
function removeTest() {
  const s = read(),
    list = audit(s).used.map((id) => stock(s, id))
  if (without) {
    without = 0
    render()
    return
  }
  if (!list.length) return tell('請先連接一件材料。')
  const d = panel(
    '如果缺少它…',
    `<p>先猜猜哪個部分會受影響，再移除一件材料。</p><div class="mKit">${list.map((x) => article('mGoWithout', x.id, '移除' + itemLabel(s, x), picture(x) + '<span>' + esc(itemLabel(s, x)) + '</span>')).join('')}</div>`,
    'mKitRoom',
  )
  on(
    {
      mGoWithout: (v) => {
        without = +v
        selection = 0
        d.close()
        render()
        const box = $('.effect')
        if (box && innerWidth < 800) box.scrollIntoView({ block: 'center' })
      },
    },
    d,
  )
}
function explain() {
  const s = read(),
    list = s.mission.roles.flatMap((r) => r.links.map((l) => [r, l, stock(s, l.item)]))
  let n = 0,
    shown = false
  if (!list.length) return
  const d = panel('我的發明', '', 'mTheatre', btn('mSay', '查看理由', 'Eye', 'fill'))
  function show() {
    const [r, l, x] = list[n]
    $('.whead h2', d).textContent = n + 1 + ' / ' + list.length + '　' + s.mission.name
    $('.wbody', d).innerHTML = `<div class="mTalk known"><div class="mZoom">${picture(x)}</div><div>
 <span>${esc(itemLabel(s, x))} × ${l.n}</span><h3>有甚麼用途<br>${esc(r.name)}？</h3>
 <p>${shown ? '因為' + esc(l.why) + '，所以可以' + esc(r.name) + '。' : '先自行說明，再查看寫下的理由。'}</p>
 ${shown ? '<div class="mAsk">' + icon('Speech', 22) + '換用其他物件可行嗎？</div>' : ''}</div></div>`
    $('.wfoot', d).innerHTML =
      (shown ? btn('mRevise', '改一改', 'Pencil') : btn('mSay', '查看理由', 'Eye', 'pale')) +
      btn('mSayNext', n + 1 === list.length ? '完成' : '下一件', 'ArrowRight', 'fill')
  }
  on(
    {
      mSay: () => {
        shown = true
        show()
      },
      mSayNext: () => {
        if (++n >= list.length) {
          d.close()
          return
        }
        shown = false
        show()
      },
      mRevise: () => {
        const [r, l] = list[n]
        d.close()
        relation(r.id, l.item)
      },
    },
    d,
  )
  show()
}
function physical() {
  const s = read(),
    m = s.mission,
    a = audit(s)
  const proof = { ...m.proof }
  const d = panel(
    '用實物測試',
    `<div class="mThink"><small>${esc(m.name)}</small><h3>${esc(info(s).test)}</h3></div>
 <p class="wminor">請由成人選擇安全、清潔的材料和場地。幼童應避免接觸細小物件。切勿自行使用尖銳工具。</p>
 <div class="mTestTabs">${resultNames.map((n, i) => btn('mStatus', n, '', 'ghost', i, 'aria-pressed="' + (proof.status === i) + '" ' + (i === 1 && !a.ready ? 'disabled' : ''))).join('')}</div>
 ${a.ready ? '' : '<p class="mFree short">有分支尚未連接，或材料數量不足。記下需要改進的地方，再回去試試。</p>'}
 ${!proof.status && (proof.note || proof.photo) ? '<p class="mFree">下方是上次的記錄。測試新版本後，請更新相片和觀察記錄。</p>' : ''}
 ${field('mTrial', '你觀察到甚麼？下次會怎樣改進？', proof.note, 160, info(s).example, true)}
 <div class="mTrialPic"></div>`,
    'mMini',
    btn('mTakeProof', '拍攝實物', 'Camera') + btn('mConfirmTest', '記錄', 'Check', 'fill'),
  )
  const preview = () =>
    ($('.mTrialPic', d).innerHTML = proof.photo
      ? `<img alt="試做實物" src="${proof.photo}">${bar('mDeleteProof', '移走相片', 'X', 'ghost')}`
      : '')
  on(
    {
      mStatus: (v) => {
        proof.status = +v
        $$('[data-w=mStatus]', d).forEach((b, i) => b.setAttribute('aria-pressed', proof.status === i))
      },
      mTakeProof: () =>
        takePhoto(
          (url) => {
            proof.photo = url
            preview()
          },
          { title: '拍下試做結果' },
        ),
      mDeleteProof: () => {
        proof.photo = ''
        preview()
      },
      mConfirmTest: () => {
        proof.note = $('#mTrial', d).value.trim()
        if (proof.status && !proof.note && !proof.photo)
          return tell('寫一句話或加入一張相片，讓同學了解試做結果。')
        if (proof.status === 1 && !a.ready) return
        d.close()
        selection = without = 0
        project.commit({ ...s, mission: { ...m, proof } })
      },
    },
    d,
  )
  preview()
}
async function printable() {
  const s = read()
  if (!s.mission) return
  const d = panel(
    '展示發明圖',
    '<p>正在整理材料和連線…</p>',
    'mPrint',
    btn('mBig', '放大查看', 'Maximize2') + btn('mPNG', '下載 PNG', 'Download', 'fill', '', 'disabled'),
  )
  const c = await mapCard(s)
  if (!d.open) return
  const b = $('.wbody', d)
  b.innerHTML = ''
  b.append(c)
  const line = document.createElement('p')
  line.className = 'wminor'
  line.textContent = '圖片只包含發明圖的內容。請先檢查相片、名稱和試做記錄。'
  b.append(line)
  $('[data-w=mPNG]', d).disabled = false
  on(
    {
      mPNG: () => savePicture(c, '發明圖'),
      mBig: (_, b) => {
        const zoom = d.classList.toggle('zoom')
        $('span', b).textContent = zoom ? '全圖' : '放大查看'
      },
    },
    d,
  )
}

const workData = () => ({ ...read(), matching: game.read(), playing: mode === 'play', activity: mode })
function readWork(v, media) {
  return {
    studio: parseBasket(v, media),
    gameState: v.matching ? readGame(v.matching) : newGame(),
    playing: v.playing === true,
    activity: v.activity === 'easy' ? 'easy' : '',
  }
}
function putWork({ studio, gameState, playing, activity }, fromFile) {
  forget()
  $('.mIsland[open]')?.close()
  mode = playing ? 'play' : activity || (studio.mission ? 'map' : 'easy')
  selection = without = 0
  project.reset(studio, fromFile)
  game.reset(gameState, fromFile)
  goTop()
}
keeps('hunt', {
  data: workData,
  // Photos and voice clips belong only in a local file. Leave the previous safe copy in place.
  read: (value) => readWork(value, () => { throw Error('Save personal media to a file') }),
  put: (value) => putWork(value, false),
})

function save() {
  const data = workData()
  if (writeProject(data, '收買佬')) {
    if(game.dirty()||project.dirty())fileReceipt.request(()=>{game.saved();project.saved()})
    else tell('請在「下載項目」查看作品檔。')
  }
}
function files() {
  const d = panel(
    '組裝遊戲和教師專區',
    `<div class="mFileGrid">
 ${btn('mSave', '下載工作檔', 'Save', 'fill') + btn('mOpen', '開啟工作檔', 'FolderOpen') + btn('mAddTeam', '加入另一組的物件', 'Users') + btn('mWipe', '清空攤位', 'Trash2', 'ghost')}</div>
 <p class="wminor">離開前請儲存進度。作品檔包括組裝進度，也可能包含相片、文字和錄音，請自行保管。</p>
 <p class="wminor">合組時，可以從另一組的工作檔選取物件，加入自己的材料箱。只會匯入物件相片、名稱和數量。</p>`,
    'mMini',
  )
  const check = async (v, media) => {
    const data = readWork(v, media)
    const s = data.studio
    await checkPhotos([...s.items.map((x) => x.photo), s.mission?.proof.photo])
    return data
  }
  on(
    {
      mSave: () => {
        d.close()
        save()
      },
      mOpen: () =>
        readProject(check, async (value) => {
          if (!(await (project.dirty() ? project : game).mayLeave())) return
          putWork(value, true)
          d.close()
        }),
      mAddTeam: () =>
        readProject(check, ({ studio: s }) => {
          if (!s.items.length) return tell('這份工作檔還沒有物件。')
          const chosen = new Set()
          const a = panel(
            '選取同學的材料',
            `<p class="wminor">只加入所選物件的相片、名稱和數量。請先徵得對方同意。</p><div class="mKit">${s.items.map((x) => article('mTeamItem', x.id, itemLabel(s, x), picture(x) + '<span>' + esc(itemLabel(s, x)) + '<small>×' + x.count + '</small></span><b>' + icon('Check', 18) + '</b>', '', 'aria-pressed="false"')).join('')}</div>`,
            'mKitRoom',
            btn('mMix', '放入我的材料箱', 'Plus', 'fill'),
          )
          on(
            {
              mTeamItem: (v, el) => {
                const k = +v
                if (chosen.has(k)) chosen.delete(k)
                else chosen.add(k)
                el.setAttribute('aria-pressed', chosen.has(k))
              },
              mMix: () => {
                if (!chosen.size) return tell('請至少選一件。')
                if (chosen.size + read().items.length > MAX_GOODS) return tell('一個箱最多放 24 件。')
                let next = read()
                for (const id of chosen) {
                  const { photo, name, sample, count } = stock(s, id)
                  next = { ...next, items: [...next.items, newItem(next, { photo, name, sample, count })] }
                }
                if (mode === 'home' || mode === 'play') mode = 'easy'
                d.close()
                a.close()
                project.commit(next)
              },
            },
            a,
          )
        }),
      mWipe: async () => {
        if (
          await confirmBox(
            '清空攤位？',
            '將移除組裝進度、物件、相片、錄音和發明圖。已下載的工作檔會保留。',
            '清空',
          )
        ) {
          forget()
          mode = 'play'
          game.reset(newGame())
          selection = without = 0
          d.close()
          project.reset(basket())
          goTop()
        }
      },
    },
    d,
  )
}
function howTo() {
  const d = panel(
    '兩人共用一部裝置',
    `<ol class="mHow">
 <li><b>聽口令，找一件物件。</b><p>拍下物件或選用示例。只拍攝物件，避開人臉和名牌。請勿碰觸同學的私人物品。</p></li>
 <li><b>讓同學猜。</b><p>觀察物件的一角，輪流猜答案。揭曉後說出一個特點，再問同學會怎樣使用它。</p></li>
 <li><b>一起動手發明。</b><p>先想想發明需要哪些功能，再把材料和用途連起來，說明選材的原因。試試移除一件材料，最後和成人一起用實物測試。</p></li>
 </ol>`,
    'mMini',
    btn('mBegin', '拍照收集', 'Camera', 'fill'),
  )
  on(
    {
      mBegin: () => {
        d.close()
        move('easy')
      },
    },
    d,
  )
}
function quick() {
  const d = panel(
    '加一件材料',
    `<div class="mFileGrid">${btn('mQuickPhoto', '拍攝物件', 'Camera', 'fill') + btn('mQuickKit', '選用現成物件', 'Boxes')}</div>`,
    'mMini',
  )
  on(
    {
      mQuickPhoto: () => {
        d.close()
        capture()
      },
      mQuickKit: () => {
        d.close()
        samples()
      },
    },
    d,
  )
}
on({
  mExplore:()=>{if(mode!=='play')move('play');board.openMap()},
  mShow:()=>{$('.mIsland[open]')?.close();move('easy')},
  mMake:()=>{$('.mIsland[open]')?.close();move('map')},
  mTitle: renameTask,
  mPlay: () => move('play'),
  mStudio: (_, button) => {
    button.closest('dialog')?.close()
    move('home')
  },
  mGather: () => move('easy'),
  mMissions: () => move('map'),
  mSwitch: chooseMission,
  mFile: files,
  mHow: howTo,
  mCall: changeCall,
  mCamera: () => capture(),
  mKit: () => samples(),
  mItem: itemPage,
  mPresent: () => present(),
  mQuick: quick,
  mUndo: () => {
    selection = without = 0
    active().go()
  },
  mRedo: () => {
    selection = without = 0
    active().go(true)
  },
  mPick: (v) => {
    if (ignoreNext) {
      ignoreNext = false
      return
    }
    without = 0
    selection = selection === +v ? 0 : +v
    render()
    if (selection && innerWidth < 761) $('.mGoal')?.scrollIntoView({ block: 'start' })
  },
  mCancelPick: () => {
    selection = 0
    render()
  },
  mRole: (v) => (selection ? supply(+v) : editRole(+v)),
  mSupply: (v) => supply(+v),
  mNewRole: () => editRole(0),
  mThink: (v) => supply(+v, 0, true),
  mLinkDetail: (v) => relation(...v.split('-').map(Number)),
  mPull: removeTest,
  mPut: () => {
    without = 0
    render()
  },
  mTest: physical,
  mExport: printable,
  mExplain: explain,
})
// Tap-to-pair is the primary route. Drag-to-branch offers the same flow on large screens.
main.addEventListener('pointerdown', (e) => {
  const cell = e.target.closest('[data-material]')
  if (!cell || !e.isPrimary || e.button !== 0) return
  ignoreNext = false
  dragging = { x: e.clientX, y: e.clientY, id: +cell.dataset.material, p: e.pointerId, cell }
  cell.setPointerCapture(e.pointerId)
})
main.addEventListener('pointermove', (e) => {
  if (!dragging || e.pointerId !== dragging.p) return
  const d = dragging
  if (!d.ghost && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 10) return
  if (!d.ghost) {
    d.ghost = $('img', d.cell).cloneNode()
    d.ghost.className = 'mFloat'
    document.body.append(d.ghost)
    main.classList.add('holding')
  }
  d.ghost.style.transform = `translate(${e.clientX - 35}px,${e.clientY - 66}px) rotate(-7deg)`
  const match = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-branch]')
  $$('.mBranch').forEach((el) => el.classList.toggle('drop', match === el))
  d.target = match ? +match.dataset.branch : 0
})
function release(e) {
  if (!dragging || e.pointerId !== dragging.p) return
  const d = dragging
  dragging = null
  if (d.ghost) {
    d.ghost.remove()
    main.classList.remove('holding')
    $$('.mBranch').forEach((el) => el.classList.remove('drop'))
    ignoreNext = true
    if (e.type === 'pointerup' && d.target) supply(d.target, d.id)
    setTimeout(() => (ignoreNext = false), 170)
  }
}
for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) main.addEventListener(ev, release)
window.addEventListener('keydown', (e) => {
  if ($('dialog[open]') || document.body.classList.contains('wstage')) return
  if (e.metaKey || e.ctrlKey) {
    if (e.key.toLowerCase() === 's') {
      e.preventDefault()
      save()
    }
    if (e.key.toLowerCase() === 'z') {
      e.preventDefault()
      selection = without = 0
      active().go(e.shiftKey)
    }
  }
  if (e.key === 'Escape' && (selection || without)) {
    selection = without = 0
    render()
  }
})
export function extend() {
  // A link selected with the chapter map open should still reach the
  // requested level. Leave work-file and teacher dialogs undisturbed.
  window.addEventListener('hashchange', () => {
    const key = location.hash.slice(1).toUpperCase()
    if (inventionCodes.includes(key) || rounds.some((r) => r.code === key)) $('.mIsland[open]')?.close()
  })
  followCode(
    [...rounds.map((m) => m.code),...inventionCodes,'MAP'],
    code,
    async (i) => {
      if(i===rounds.length+inventionCodes.length) {
        if(mode!=='play')move('play')
        board.openMap()
      } else if(i===rounds.length){
        move('easy')
      } else if (rounds[i]) {
        mode = 'play'
        game.commit({ ...game.read(), index: i })
      } else {
        if (!(await project.mayLeave())) return
        forget()
        mode = 'map'
        project.reset(basket(i-rounds.length))
      }
      selection = without = 0
      goTop()
    },
  )
  kitReady.then(() => {
    ready = true
    render()
    if (!entry || entry === 'MAP') board.openMap()
    document.body.dataset.ready = 'yes'
  })
  return {
    getCode: code,
    prepare: () => {
      if (mode === 'home' && read().items.length) move('easy')
    },
  }
}
