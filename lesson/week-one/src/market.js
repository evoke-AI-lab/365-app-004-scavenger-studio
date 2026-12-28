// Materials are props. The child supplies the relation, a partner tests it.
import { num, safety, clean } from './intent.js'
export const goods = [
  ['紙巾盒', 1],
  ['樽蓋', 4],
  ['飲管', 2],
  ['膠紙', 1],
  ['瓦通紙', 2],
  ['雪條棍', 4],
  ['棉繩', 1],
  ['木夾', 2],
  ['空膠樽', 1],
  ['紙杯', 1],
  ['小毛巾', 1],
  ['膠片', 1],
  ['紙筒', 1],
  ['小球', 1],
  ['海綿', 1],
  ['色紙', 5],
]
export const calls = [
  '收集一件你想介紹的物件',
  '收集一件會滾動的物件',
  '收集一件能盛載物品的東西',
  '收集一件可以彎曲的物件',
  '收集一件不怕水的物件',
  '收集一件能發出聲音的物件',
  '收集一件摸起來很柔軟的物件',
  '收集一件有多種用途的物件',
  '收集一件你原本打算丟棄的物件',
]
export const properties = [
  '呈圓形',
  '足夠堅硬',
  '有孔',
  '有黏力',
  '足夠長',
  '有彈性',
  '吸水',
  '不怕水',
  '輕巧',
  '柔軟',
  '可以彎曲',
  '能盛載物品',
]
export const prompts = [
  '哪個細節讓你猜到答案？',
  '換一個地方，它還有甚麼用途？',
  '如果它變軟了，還能使用嗎？',
  '能否找到另一件物件代替它？',
  '如果只能用一半，還可以做甚麼？',
]
export const missions = [
  ['L01', '拍照收集', 'Camera', '和同學輪流猜物件。', [], [], ''],
  [
    'L02',
    '送貨小車',
    'Truck',
    '製作一輛小車，把一塊擦膠運送到另一張桌子。',
    ['承托貨物', '讓車移動', '固定車輪'],
    ['貨物放在哪裏？', '小車怎樣移動？', '車輪會脫落嗎？'],
    '在車上放一塊擦膠，輕推小車前進 30 厘米。貨物或車輪有掉下來嗎？',
    '例如，小車轉彎時，擦膠掉了。我想加一道矮欄。',
  ],
  [
    'L03',
    '跨河小橋',
    'Construction',
    '讓玩具車駛過一條寬 15 厘米的河。',
    ['橫跨兩岸', '承托重量', '防止滑走'],
    ['橋面要多長？', '哪裏會彎曲？', '怎樣防止小車滑走？'],
    '用兩本書代表兩岸，相距 15 厘米。將玩具車停在橋中央五秒，觀察橋面的變化。',
    '例如，車停在橋中央時，橋面彎了。我想加一根橋柱。',
  ],
  [
    'L04',
    '小熊避雨亭',
    'Umbrella',
    '下雨了，請為紙熊建一間能擋雨的小屋。',
    ['遮雨', '撐起屋頂', '引走雨水'],
    ['甚麼材料可以擋雨？', '如何固定屋頂？', '雨水會流向哪裏？'],
    '把紙熊放進屋內，請教師用滴管在屋頂滴五滴水。紙熊有沒有弄濕？',
    '例如，水從屋頂的縫滴下來。我想把兩塊膠片疊好。',
  ],
  [
    'L05',
    '護蛋速遞',
    'Package',
    '將一隻容易變形的泥膠蛋送到鄰組。',
    ['減輕碰撞', '限制移動', '方便提起'],
    ['哪裏容易受撞擊？', '蛋會四處滾動嗎？', '應握住哪個位置？'],
    '放入泥膠蛋，把容器送到鄰桌再打開。泥膠蛋有移位或被壓扁嗎？',
    '例如，泥膠蛋滾到盒角。我想在四周加海綿。',
  ],
  [
    'L06',
    '瞭望塔',
    'Castle',
    '建一座能承托小玩偶的塔。',
    ['穩固底座', '撐高平台', '承托玩偶'],
    ['底座應有甚麼形狀？', '哪裏要夠堅硬？', '玩偶放在哪裏？'],
    '把塔放在平面上，塔要比一支鉛筆高。將小玩偶放在塔頂十秒，觀察塔向哪邊傾斜。',
    '例如，放上玩偶後，塔向左傾。我想加闊底座。',
  ],
  [
    'L07',
    '雨聲樂器',
    'Music2',
    '用雙手模仿大雨和微雨的聲音。',
    ['發出聲音', '控制快慢', '封好兩端'],
    ['移動甚麼會發出聲音？', '怎樣放慢節奏？', '如何防止材料漏出？'],
    '背向同學演奏兩次。請同學指出哪一次是微雨。小物件須由成人封好。',
    '例如，兩次都像大雨。我想試試慢慢轉動紙筒。',
  ],
  [
    'L08',
    '慢速球道',
    'Route',
    '讓一個大球慢慢滾動，最後停在指定位置。',
    ['引導方向', '減慢速度', '接住球'],
    ['從哪個高處出發？', '怎樣減慢速度？', '最後會到哪裏？'],
    '從同一位置放開同一個球，不要推。第二次只在球道上加一塊毛巾墊。球滾得較慢嗎？停在哪裏？',
    '例如，加上毛巾後，球太早停下來。我想把毛巾摺短一點。',
  ],
  [
    'L09',
    '迷你劇場',
    'Theater',
    '在桌面上為同學演一幕會動的紙偶戲。',
    ['撐起舞台', '移動角色', '轉換背景'],
    ['怎樣固定舞台？', '手放在哪裏？', '轉場時要更換甚麼？'],
    '請另一組試着換景。角色能否繼續移動？試說一句對白。',
    '例如，換景時，紙偶被擋住了。我想把背景移後。',
  ],
  [
    'L10',
    '載貨小船',
    'Ship',
    '用一艘小船把三塊積木運到對岸。',
    ['浮在水面', '保持平衡', '保護貨物'],
    ['甚麼可以浮起來？', '貨物放在哪裏才不會翻船？', '怎樣保持貨物乾爽？'],
    '請成人準備淺水盤，移開電子裝置。每次放上一塊積木，觀察船身哪一側先下沉。',
    '例如，第三塊積木放在船頭時，船頭下沉了。我想把它移到中間。',
  ],
  [
    'L11',
    '長臂夾夾樂',
    'Grab',
    '留在原位，試着夾起桌面遠處的紙團。',
    ['伸到遠處', '夾實紙團', '控制開合'],
    ['距離有多遠？', '表面會打滑嗎？', '手指怎樣控制開合？'],
    '坐在原位，保持身體挺直。夾起紙團後再放下。哪一步最容易令紙團掉下來？',
    '例如，紙團滑了下來。我想在夾口加一塊海綿。',
  ],
  [
    'L12',
    '自訂發明',
    'Lightbulb',
    '你想為誰解決甚麼問題？',
    ['', '', ''],
    ['第一步要做到甚麼？', '還需要甚麼？', '最後怎樣使用？'],
    '請同學試用。怎樣知道你的發明有幫助？',
    '例如，同學試用時，底座滑動了。我想加一塊防滑墊。',
  ],
].map(([code, name, ic, ask, roles, hints, test, example]) => ({ code, name, ic, ask, roles, hints, test, example }))

// The L-codes in existing work files predate the hundred assembly levels.
export const inventionCode = ({ code }) => code === 'L01' ? 'SHOW' : code === 'L12' ? 'LAB' : 'I' + code.slice(1)
export const MAX_GOODS = 24,
  MAX_ROLE = 5,
  MAX_PER = 4
export function task(i, name = '') {
  const m = missions[i]
  return {
    code: m.code,
    name: name || m.name,
    roles: m.roles.map((_, j) => ({ id: j + 1, name: '', hint: m.hints[j], links: [] })),
    proof: { status: 0, note: '', photo: '' },
  }
}
export function basket(i = 0) {
  return { call: calls[0], items: [], mission: i ? task(i) : null }
}
export const info = (s) => missions.find((m) => m.code === s.mission?.code) || missions[0]
export const stock = (s, id) => s.items.find((j) => j.id === id)
export const slot = (s, id) => s.mission?.roles.find((j) => j.id === id)
export const nextID = (l) => Math.max(0, ...l.map((x) => x.id)) + 1
export const newItem = (s, props = {}) => ({
  id: nextID(s.items),
  name: '物件 ' + nextID(s.items),
  count: 1,
  photo: '',
  stamp: false,
  note: '',
  audio: '',
  sample: -1,
  call: s.call,
  ...props,
})
export function fromKit(s, i) {
  const [name, count] = goods[i]
  return newItem(s, { name, count, sample: i })
}
export const changedProof = (m) => ({ ...m, proof: { ...m.proof, status: 0 } })
export function changeObject(s, id, patch) {
  const m = s.mission,
    old = stock(s, id),
    countChanged = patch.count !== undefined && old && patch.count !== old.count
  return {
    ...s,
    items: s.items.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    mission: m && countChanged && m.roles.some((r) => r.links.some((l) => l.item === id)) ? changedProof(m) : m,
  }
}
export function dropObject(s, id) {
  const m = s.mission
  if (!m) return { ...s, items: s.items.filter((j) => j.id !== id) }
  const hit = m.roles.some((r) => r.links.some((l) => l.item === id))
  return {
    ...s,
    items: s.items.filter((j) => j.id !== id),
    mission: hit
      ? changedProof({ ...m, roles: m.roles.map((r) => ({ ...r, links: r.links.filter((l) => l.item !== id) })) })
      : m,
  }
}
export function changeRole(s, id, changes) {
  return {
    ...s,
    mission: changedProof({
      ...s.mission,
      roles: s.mission.roles.map((r) => (r.id === id ? { ...r, ...changes } : r)),
    }),
  }
}
export function connect(s, id, item, why, n = 1) {
  safety(stock(s, item) && slot(s, id))
  const r = slot(s, id),
    links = r.links.filter((l) => l.item !== item)
  safety(links.length < MAX_PER)
  return changeRole(s, id, { links: [...links, { item, why: clean(why, 44).trim(), n: num(n, 1, 99, true) }] })
}
export function audit(s, without = 0) {
  const m = s.mission
  if (!m) return null
  const spent = new Map(),
    affected = [],
    missing = [],
    incomplete = [],
    short = []
  for (const r of m.roles) {
    const edges = r.links.filter((l) => l.item !== without)
    if (!edges.length || !r.name.trim()) missing.push(r.id)
    if (edges.length !== r.links.length) affected.push(r.id)
    for (const l of edges) {
      spent.set(l.item, (spent.get(l.item) || 0) + l.n)
      if (!l.why.trim()) incomplete.push([r.id, l.item])
    }
  }
  for (const [id, n] of spent) {
    const have = stock(s, id)?.count || 0
    if (have < n) short.push({ id, have, need: n })
  }
  const used = Array.from(spent.keys())
  const ready = !missing.length && !incomplete.length && !short.length
  return { affected, spent, used, short, missing, incomplete, ready }
}
function unique(list) {
  safety(list.length === new Set(list.map((x) => x.id)).size)
  return list
}
const ident = (id) => num(id, 1, 1000000, true)
export function parseBasket(s, media) {
  safety(s && Array.isArray(s.items) && s.items.length <= MAX_GOODS)
  const out = { call: clean(s.call, 32), items: [], mission: null }
  out.items = unique(
    s.items.map((x) => {
      const o = {
        id: ident(x.id),
        name: clean(x.name, 16),
        count: num(x.count, 1, 99, true),
        photo: x.photo ? media(x.photo, 'photo') : '',
        stamp: x.stamp === true,
        note: clean(x.note, 96),
        call: clean(x.call, 32),
        audio: x.audio ? media(x.audio, 'audio') : '',
        sample: num(x.sample, -1, goods.length - 1, true),
      }
      safety(!!o.name.trim() && !!o.photo === (o.sample === -1))
      return o
    }),
  )
  if (s.mission !== null) {
    const { name, code, roles, proof } = s.mission,
      i = missions.findIndex((m) => m.code === code)
    safety(i > 0 && Array.isArray(roles) && roles.length >= 2 && roles.length <= MAX_ROLE)
    const m = task(i, clean(name, 22))
    out.mission = m
    m.roles = unique(
      roles.map((r) => {
        safety(Array.isArray(r.links) && r.links.length <= MAX_PER)
        const o = {
          id: ident(r.id),
          name: clean(r.name, 15),
          hint: clean(r.hint, 32),
          links: r.links.map((e) => ({ item: ident(e.item), why: clean(e.why, 44), n: num(e.n, 1, 99, true) })),
        }
        safety(
          new Set(o.links.map((l) => l.item)).size === o.links.length && o.links.every((l) => stock(out, l.item)),
        )
        return o
      }),
    )
    m.proof = {
      note: clean(proof.note, 160),
      photo: proof.photo ? media(proof.photo, 'photo') : '',
      status: num(proof.status, 0, 2, true),
    }
    if (!audit(out).ready) m.proof.status = 0
  }
  return out
}
