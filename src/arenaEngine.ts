export type ArenaInput = { x: number, z: number, action?: 'punch' | 'kick' | 'jump' | 'dash' | 'beam' | 'burst' | 'repair', guard?: boolean, tap?: boolean }
export type Loadout = { name: string, art: string, power: number, hp: number, attack: number }
export type Fighter = Loadout & {
  id: number, team: number, x: number, z: number, y: number, angle: number, hpNow: number, energy: number,
  cooldown: number, air: number, evade: number, guarding: boolean, hit: number, motion: number,
  pose: string, repair: boolean, combo: number, comboTime: number, beamTime: number,
}
type Clash = { left: number, right: number, time: number, taps: [number, number] }
export type ArenaEvent = { type: string, x: number, z: number, id: number, target?: number, nonce: number }
export type ArenaState = { fighters: Fighter[], countdown: number, time: number, clock: number, winner: number | null, clash: Clash | null, events: ArenaEvent[], difficulty: number, buildings: number[] }
export const botLoadouts: Loadout[] = [
  { name: '烬兽', art: 'ember', power: 20, hp: 137, attack: 31 },
  { name: '夜胄', art: 'violet', power: 10, hp: 150, attack: 23 },
  { name: '蚀皇', art: 'void', power: 30, hp: 142, attack: 25 },
]
export const blankInput: ArenaInput = { x: 0, z: 0 }
export const buildingSites = [[-12, -6], [11, -7], [-13, 4], [13, 4], [-8, -9], [7, -9]]
export function createArena(loadouts: Loadout[], difficulty = 0): ArenaState {
  return {
    countdown: 3, time: 100, clock: 0, winner: null, clash: null, events: [], difficulty, buildings: buildingSites.map(() => 100),
    fighters: loadouts.map((profile, id) => ({
      ...profile, id, team: id % 2, x: id % 2 === 0 ? -6.2 : 6.2, z: loadouts.length > 2 ? (id < 2 ? 2.7 : -2.7) : 0,
      y: 0, angle: id % 2 === 0 ? Math.PI / 2 : -Math.PI / 2, hpNow: profile.hp, energy: 35,
      cooldown: 0, air: 0, evade: 0, guarding: false, hit: 0, motion: 0, pose: 'idle', repair: true, combo: 0, comboTime: 0, beamTime: 0,
    })),
  }
}
const distance = (a: Fighter, b: Fighter) => Math.hypot(a.x - b.x, a.z - b.z)
function closest(fighter: Fighter, fighters: Fighter[]) {
  return fighters.filter(other => other.team !== fighter.team && other.hpNow > 0).sort((a, b) => distance(fighter, a) - distance(fighter, b))[0]
}
let nonce = 0
function event(state: ArenaState, type: string, fighter: Fighter, target?: Fighter) {
  state.events.push({ type, x: fighter.x, z: fighter.z, id: fighter.id, target: target?.id, nonce: ++nonce })
  if (state.events.length > 12) state.events.shift()
}
function strike(state: ArenaState, source: Fighter, target: Fighter, amount: number, type = 'hit') {
  if (target.evade > 0 || target.hpNow <= 0) return
  const damage = amount * (target.guarding ? .32 : 1) * (type === 'hit' && target.y > .65 ? .3 : 1)
  target.hpNow = Math.max(0, target.hpNow - damage)
  target.hit = .30
  target.energy = Math.min(100, target.energy + 6)
  event(state, target.guarding ? 'shield' : type === 'hit' ? 'impact' : 'beamHit', target, source)
}
function ai(state: ArenaState, fighter: Fighter, target: Fighter): ArenaInput {
  const d = distance(fighter, target)
  const t = state.clock + fighter.id * .7
  const step = Math.max(.001, d)
  const approach = d > 2.3 ? .77 + state.difficulty * .05 : d < 1.25 ? -.33 : 0
  const x = (target.x - fighter.x) / step * approach
  const z = (target.z - fighter.z) / step * approach
  const guard = state.difficulty > 0 && d < 3.5 && Math.sin(t * 2.4) > .79
  const canAttack = Math.sin(t * (2 + state.difficulty * .24)) > -.32 + (state.difficulty === 0 ? .23 : 0)
  const action = fighter.cooldown > 0 || guard || !canAttack ? undefined
    : fighter.energy >= 44 && (target.beamTime > 0 || d > 4.7 && Math.sin(t * 1.9) > .75) ? 'beam'
    : d < 2.7 ? (Math.sin(t * 1.6) > .6 ? 'kick' : 'punch') : undefined
  return { x, z, action, guard }
}
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
const ready = (fighter: Fighter) => fighter.cooldown <= 0 && fighter.hit <= 0
function advanceFighter(state: ArenaState, fighter: Fighter, target: Fighter, input: ArenaInput, dt: number) {
  fighter.cooldown -= dt
  fighter.hit -= dt
  fighter.evade -= dt
  fighter.comboTime -= dt
  fighter.guarding = !!input.guard && fighter.beamTime <= 0
  fighter.energy = Math.min(100, fighter.energy + dt * (fighter.guarding ? 8 : 9))
  if (fighter.comboTime <= 0) fighter.combo = 0
  if (fighter.y > 0 || fighter.air > 0) {
    fighter.air -= dt * 14
    fighter.y = Math.max(0, fighter.y + fighter.air * dt)
    if (fighter.y === 0 && fighter.air < 0) fighter.air = 0
  }
  const move = Math.hypot(input.x, input.z)
  fighter.motion = move
  if (move > .05 && fighter.beamTime <= 0 && fighter.hit <= 0) {
    const speed = (fighter.guarding ? 2.1 : fighter.evade > 0 ? 13 : 5.4) * dt / Math.max(1, move)
    fighter.x = clamp(fighter.x + input.x * speed, -13.6, 13.6)
    fighter.z = clamp(fighter.z + input.z * speed, -7.3, 7.3)
  }
  fighter.angle = Math.atan2(target.x - fighter.x, target.z - fighter.z)
  if (fighter.cooldown <= 0 && fighter.beamTime <= 0) fighter.pose = fighter.guarding ? 'guard' : fighter.y > 0 ? 'jump' : move > .05 ? 'run' : 'idle'
  if (!ready(fighter) || fighter.guarding || !input.action) return
  if (input.action === 'repair' && fighter.repair && fighter.hpNow < fighter.hp) {
    fighter.hpNow = Math.min(fighter.hp, fighter.hpNow + Math.round(fighter.hp * .25))
    fighter.repair = false
    fighter.cooldown = .64
    fighter.pose = 'repair'
    event(state, 'repair', fighter)
  } else if (input.action === 'jump' && fighter.y === 0) {
    fighter.air = 6.3
    fighter.cooldown = .30
    fighter.pose = 'jump'
  } else if (input.action === 'dash') {
    fighter.evade = .26
    fighter.cooldown = .36
    fighter.pose = 'dash'
    if (move < .05) {
      fighter.x = clamp(fighter.x - Math.sin(fighter.angle) * 2, -13.6, 13.6)
      fighter.z = clamp(fighter.z - Math.cos(fighter.angle) * 2, -7.3, 7.3)
    }
  } else if (input.action === 'punch' || input.action === 'kick') {
    const kicking = input.action === 'kick'
    fighter.pose = input.action
    fighter.cooldown = kicking ? .62 : .38
    if (distance(fighter, target) < (kicking ? 3.13 : 2.65)) {
      fighter.combo = Math.min(5, fighter.combo + 1)
      fighter.comboTime = 1.35
      fighter.energy = Math.min(100, fighter.energy + 8)
      strike(state, fighter, target, fighter.attack * (kicking ? .61 : .43) * (1 + fighter.combo * .05))
    }
  } else if (input.action === 'beam' || input.action === 'burst') {
    const burst = input.action === 'burst'
    if (fighter.energy < (burst ? 80 : 40)) return
    fighter.energy -= burst ? 80 : 40
    fighter.pose = input.action
    fighter.cooldown = .92
    fighter.beamTime = burst ? .70 : .52
    event(state, input.action, fighter, target)
  }
}
function resolveBeams(state: ArenaState, dt: number) {
  for (const fighter of state.fighters) {
    if (fighter.hpNow <= 0 || fighter.beamTime <= 0) continue
    const target = closest(fighter, state.fighters)
    if (!target) continue
    if (target.beamTime > 0 && closest(target, state.fighters) === fighter) {
      fighter.beamTime = 0
      target.beamTime = 0
      event(state, 'clash', fighter, target)
      const left = fighter.team === 0 ? fighter : target
      const right = left === fighter ? target : fighter
      const a = left.power
      const b = right.power
      if (a === b) state.clash = { left: left.id, right: right.id, time: 2.5, taps: [0, 0] }
      else strike(state, a > b ? left : right, a > b ? right : left, 54, 'beam')
      continue
    }
    fighter.beamTime -= dt
    if (fighter.beamTime <= 0) {
      const burst = fighter.pose === 'burst'
      strike(state, fighter, target, (burst ? 48 : 30) + Math.min(34, fighter.power * .18), 'beam')
      for (const [index, [x, z]] of buildingSites.entries()) {
        const ex = target.x - fighter.x
        const ez = target.z - fighter.z
        const magnitude = Math.hypot(ex, ez) || 1
        const dx = x - fighter.x
        const dz = z - fighter.z
        const ahead = (dx * ex + dz * ez) / magnitude
        if (ahead > 0 && Math.abs(dx * ez - dz * ex) / magnitude < (burst ? 3.5 : 2.3)) state.buildings[index] = Math.max(0, state.buildings[index] - (burst ? 100 : 50))
      }
    }
  }
}
export function stepArena(state: ArenaState, inputs: Map<number, ArenaInput>, dt: number) {
  if (state.winner !== null) return
  state.clock += dt
  if (state.countdown > 0) {
    state.countdown = Math.max(0, state.countdown - dt)
    if (state.countdown === 0) for (const fighter of state.fighters) event(state, 'transform', fighter)
    return
  }
  state.time = Math.max(0, state.time - dt)
  if (state.clash) {
    const clash = state.clash
    clash.time -= dt
    for (const [side, id] of [clash.left, clash.right].entries()) {
      if (inputs.get(id)?.tap || !inputs.has(id) && Math.random() < dt * (4 + state.difficulty * .75)) clash.taps[side]++
    }
    if (clash.time <= 0) {
      const left = state.fighters[clash.left]
      const right = state.fighters[clash.right]
      if (clash.taps[0] === clash.taps[1]) { strike(state, left, right, 12, 'beam'); strike(state, right, left, 12, 'beam') }
      else strike(state, clash.taps[0] > clash.taps[1] ? left : right, clash.taps[0] > clash.taps[1] ? right : left, 62, 'beam')
      state.clash = null
    }
  } else {
    for (const fighter of state.fighters) {
      if (fighter.hpNow <= 0) continue
      const target = closest(fighter, state.fighters)
      if (target) advanceFighter(state, fighter, target, inputs.get(fighter.id) ?? ai(state, fighter, target), dt)
    }
    resolveBeams(state, dt)
  }
  const remaining = [0, 1].map(team => state.fighters.filter(fighter => fighter.team === team).reduce((sum, fighter) => sum + fighter.hpNow, 0))
  if (remaining.includes(0) || state.time <= 0) state.winner = remaining[0] === remaining[1] ? -1 : remaining[0] > remaining[1] ? 0 : 1
}
