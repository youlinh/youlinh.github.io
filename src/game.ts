export const rarities = ['N', 'R', 'SR', 'SSR', 'UR', 'HR', 'MR', 'SGR', 'LGR', 'CP', 'LR', 'SLR', 'WCR', 'GMR', 'GP', 'OR', 'ZR', 'SHR', 'USR', 'XR', 'SP', 'SPR', 'BCR', 'PSR', '隐藏'] as const
export type Role = '输出' | '守护' | '治疗' | '控制'
export const roles: Role[] = ['输出', '守护', '治疗', '控制']
const core = [
  { name: '赤曜', title: '星火先锋', role: '输出', art: 'crimson', color: '#fa6667', power: '赤曜裂光', atk: 31, def: 13, hp: 125 },
  { name: '夜胄', title: '暗星机甲', role: '守护', art: 'violet', color: '#b49afc', power: '星盾反击', atk: 22, def: 23, hp: 154 },
  { name: '辉冕', title: '晨星圣铠', role: '治疗', art: 'gold', color: '#ffca77', power: '晨辉复苏', atk: 23, def: 14, hp: 130 },
  { name: '苍岚', title: '霜雷游侠', role: '控制', art: 'teal', color: '#67e2f1', power: '极寒震荡', atk: 27, def: 15, hp: 118 },
  { name: '烬兽', title: '熔核巨兽', role: '输出', art: 'ember', color: '#ff935a', power: '熔核爆发', atk: 32, def: 12, hp: 134 },
  { name: '蚀皇', title: '暗晶霸主', role: '守护', art: 'void', color: '#ed73d1', power: '暗晶屏障', atk: 27, def: 20, hp: 145 },
] as const
const variants = ['原型', '白银', '耀光', '极式', '超限', '星链', '煌临', '星蚀', '圣装', '共鸣', '超频', '进化', '无垠', '曜冕', '奇点', '双生', '零界', '混沌', '寰宇', '极昼', '创星', '终焉', '永劫', '起源', '隐曜']
const treatments = ['基础', '透明', '镭射', '烫金', '立体', '签名', '拼图']
export const catalog = rarities.map((rarity, rank) => {
  const fighter = core[rank % core.length]
  return { ...fighter, portrait: rank < 6 ? fighter.art : 'variant-' + rank, id: rank, rarity, name: fighter.name + (rank === 24 ? '·隐曜' : rank < 4 ? '' : '·' + variants[rank]), treatment: treatments[rank % treatments.length] }
})
const bossNames = ['铁穹魇龙', '熔核暴君', '霜寂君主', '虚空之王']
const bosses = bossNames.map((name, index) => ({ ...core[index % 2 === 0 ? 4 : 5], name, id: 25 + index, portrait: 'variant-' + (25 + index), rarity: rarities[15 + index * 2], title: '战役首领奖励', treatment: '首领限定' }))
export function cardInfo(id: number) {
  return catalog[id] ?? bosses[id - 25] ?? catalog[0]
}
export type Owned = { uid: string, id: number, level: number }
export type Difficulty = 0 | 1 | 2 | 3 | 4
export const difficultyNames = ['基础', '进阶', '困难', '极限', '噩梦']
export const rewards = [70, 120, 200, 350, 600]
export const worlds = [
  { name: '城市保卫战', en: 'METRO DEFENSE', art: 'metro', color: '#63b9ff', enemy: '裂隙侵袭体', boss: bossNames[0] },
  { name: '熔岩世界', en: 'MOLTEN FRONT', art: 'molten', color: '#ff8c60', enemy: '焚岩猎兽', boss: bossNames[1] },
  { name: '极寒星球', en: 'FROZEN ORBIT', art: 'frozen', color: '#6fe7f0', enemy: '凛冬哨兵', boss: bossNames[2] },
  { name: '辉光之都', en: 'RADIANT CITADEL', art: 'citadel', color: '#d6a8ff', enemy: '虚空军团', boss: bossNames[3] },
]
export const worldAt = (stage: number) => Math.min(3, Math.floor((stage - 1) / 100))
export const stageName = (stage: number) => stage % 100 === 0 ? worlds[worldAt(stage)].boss : stage === 1 ? '都市警报' : worlds[worldAt(stage)].enemy
export const makeCard = (id: number, level = 0): Owned => ({
  uid: crypto.randomUUID?.() ?? Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, '0')).join(''),
  id, level,
})
export const beamPower = (card: Owned) => card.level + rarities.indexOf(cardInfo(card.id).rarity) * 10
export function stats(card: Owned) {
  const info = cardInfo(card.id)
  const rank = rarities.indexOf(info.rarity)
  const rarityScale = 1 + rank * .045
  return {
    atk: Math.round(info.atk * rarityScale * (1 + card.level * .08)),
    def: Math.round(info.def * rarityScale * (1 + card.level * .06)),
    hp: Math.round(info.hp * rarityScale * (1 + card.level * .10)),
  }
}

export type Lost = { stage: number, card: Owned }
export type Save = {
  gold: number
  inventory: Owned[]
  squad: string[]
  progress: number
  wins: number
  difficulty: Difficulty
  lost: Lost[]
  pity: number[]
  sound: boolean
}
export const newSave = (): Save => {
  const inventory = [0, 1, 2, 3].map(id => makeCard(id))
  return { gold: 1000, inventory, squad: inventory.slice(0, 3).map(card => card.uid), progress: 1, wins: 0, difficulty: 0, lost: [], pity: Array(10).fill(0), sound: true }
}
const KEY = 'astral-armor-v1'
export function cachedSave(): Save {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (Array.isArray(data?.inventory) && data.inventory.length && Array.isArray(data?.squad) && Array.isArray(data?.pity)) return data
  } catch { /* use starter cards */ }
  return newSave()
}
let database: Promise<IDBDatabase> | undefined
function openDatabase() {
  return database ??= new Promise((resolve, reject) => {
    const request = indexedDB.open(KEY, 1)
    request.onupgradeneeded = () => request.result.createObjectStore('saves')
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}
export async function loadSave(): Promise<Save | undefined> {
  try {
    const db = await openDatabase()
    return await new Promise((resolve, reject) => {
      const request = db.transaction('saves').objectStore('saves').get('player')
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  } catch { return undefined }
}
export function storeSave(save: Save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)) } catch { /* IndexedDB can still persist */ }
  void openDatabase().then(db => {
    db.transaction('saves', 'readwrite').objectStore('saves').put(save, 'player')
  }).catch(() => {})
}
export const packPrices = [100, 300, 450, 500, 570, 610, 697, 900, 950, 1000]
export const packCounts = [3, 5, 5, 6, 6, 7, 8, 8, 9, 10]
export const packCaps = [2, 3, 4, 6, 8, 13, 17, 18, 21, 24]
export const packNames = ['先遣补给', '银翼补给', '跃迁密匣', '暗星密匣', '辉光秘藏', '星宫秘藏', '异界遗匣', '幻神遗匣', '超星圣约', '终极星匣']
export const packColors = ['#7faaff', '#6fd5ef', '#83e8c3', '#a5a1ff', '#be91ff', '#f695e2', '#ff8ca8', '#ffa36b', '#ffd281', '#8cdaff']
export function packOdds(index: number) {
  const max = packCaps[index]
  const weights = rarities.slice(0, max + 1).map((_, rank) => rank === 24 ? .12 : rank === max ? (index < 3 ? 4 : 1) : 65 * Math.pow(.66, rank))
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  return weights.map(weight => weight * 100 / total)
}
export function buyPack(save: Save, index: number) {
  const cost = packPrices[index]
  if (save.gold < cost) return null
  const cap = packCaps[index]
  const guarantee = cap === 24 ? 23 : cap
  const odds = packOdds(index)
  const pity = [...save.pity]
  let hit = false
  const cards = Array.from({ length: packCounts[index] }, (_, slot) => {
    let roll = Math.random() * 100
    let rank = odds.findIndex(chance => (roll -= chance) < 0)
    if (slot === packCounts[index] - 1 && pity[index] >= 7 && !hit && rank < guarantee) rank = guarantee
    if (rank >= guarantee) hit = true
    return makeCard(rank < 0 ? cap : rank)
  })
  pity[index] = hit ? 0 : pity[index] + 1
  return { cards, save: { ...save, gold: save.gold - cost, inventory: [...save.inventory, ...cards], pity } }
}
export function reconcileSquad(inventory: Owned[], squad: string[]) {
  const available = new Set(inventory.map(card => card.uid))
  const kept = squad.filter(key => available.has(key))
  return kept.length ? kept : inventory.slice(0, 3).map(card => card.uid)
}
export function fuse(save: Save, uid: string): Save | null {
  const base = save.inventory.find(card => card.uid === uid)
  if (!base || base.level >= 100) return null
  const duplicate = save.inventory.find(card => card.uid !== uid && card.id === base.id && card.level === base.level)
  if (!duplicate) return null
  const inventory = save.inventory.filter(card => card.uid !== duplicate.uid).map(card => card.uid === uid ? { ...card, level: card.level + 1 } : card)
  const squad = [...new Set(save.squad.map(key => key === duplicate.uid ? uid : key))]
  return { ...save, inventory, squad: reconcileSquad(inventory, squad) }
}
export function settle(save: Save, stage: number, win: boolean, enemy: Owned, participantIds: string[]) {
  if (win) {
    const firstClear = stage === save.progress && save.progress <= 400
    const reclaimed = save.lost.filter(entry => entry.stage === stage)
    const conquest = firstClear && stage % 100 === 0 ? makeCard(25 + worldAt(stage)) : makeCard(enemy.id)
    const award = rewards[save.difficulty] + (firstClear && stage % 100 === 0 ? 400 : 0)
    return {
      save: { ...save, wins: save.wins + 1, gold: save.gold + award, progress: firstClear ? stage + 1 : save.progress,
        lost: save.lost.filter(entry => entry.stage !== stage), inventory: [...save.inventory, conquest, ...reclaimed.map(entry => entry.card)] },
      title: '战斗胜利', message: '获得 ' + award + ' 金币与「' + cardInfo(conquest.id).name + '」' + (reclaimed.length ? '，夺回 ' + reclaimed.length + ' 张卡牌' : '。'),
    }
  }
  const target = stage > 1 && save.inventory.length > 1 ? save.inventory.find(card => participantIds.includes(card.uid)) : undefined
  if (!target) return { save, title: '战斗失败', message: stage === 1 ? '首关训练保护已生效。' : '最后一张卡牌受到保护。' }
  const inventory = save.inventory.filter(card => card.uid !== target.uid)
  return { save: { ...save, inventory, squad: reconcileSquad(inventory, save.squad), lost: [...save.lost, { stage, card: target }] }, title: '战斗失败', message: '「' + cardInfo(target.id).name + '」被敌方夺走。重返本关并获胜即可夺回。' }
}
let audio: AudioContext | undefined
export function sound(enabled: boolean, type: 'hit' | 'win' | 'select' | 'beam' | 'open' = 'select') {
  if (!enabled) return
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') void audio.resume()
    const context = audio
    const oscillator = context.createOscillator()
    const volume = context.createGain()
    const now = context.currentTime
    const pitches = { hit: [140, 48], win: [520, 920], select: [320, 530], beam: [250, 800], open: [240, 1240] }
    const [start, end] = pitches[type]
    oscillator.type = type === 'hit' ? 'triangle' : 'sine'
    oscillator.frequency.setValueAtTime(start, now)
    oscillator.frequency.exponentialRampToValueAtTime(end, now + .22)
    volume.gain.setValueAtTime(.001, now)
    volume.gain.linearRampToValueAtTime(.10, now + .025)
    volume.gain.exponentialRampToValueAtTime(.001, now + .26)
    oscillator.connect(volume).connect(context.destination)
    oscillator.start(now)
    oscillator.stop(now + .27)
  } catch { /* audio is optional */ }
}
