import { useState } from 'react'
import { ArrowLeft, Crosshair, HeartPulse, Shield, Sparkles, Swords } from 'lucide-react'
import { beamPower, cardInfo, makeCard, stageName, stats, worldAt, worlds, type Difficulty, type Lost, type Owned } from './game'
import { CardFace, Health } from './components'
import { artwork } from './assets'

type Unit = Owned & { hp: number, max: number, atk: number, def: number }
type Action = 'hit' | 'guard' | 'heal' | 'skill'
const commands = [
  { id: 'hit', label: '攻击', detail: '单体伤害', icon: Swords },
  { id: 'guard', label: '防御', detail: '减免伤害', icon: Shield },
  { id: 'heal', label: '治疗', detail: '恢复生命', icon: HeartPulse },
  { id: 'skill', label: '必杀', detail: '消耗 2 点能量', icon: Sparkles },
] as const
const unit = (card: Owned, scale = 1): Unit => {
  const value = stats(card)
  const hp = Math.round(value.hp * scale)
  return { ...card, hp, max: hp, atk: Math.round(value.atk * scale), def: Math.round(value.def * scale) }
}
export function CardBattle({ team, stage, difficulty, lost, onBack, onFinish, onSound }: {
  team: Owned[], stage: number, difficulty: Difficulty, lost: Lost[], onBack: () => void,
  onFinish: (win: boolean, enemy: Owned) => void, onSound: (type: 'hit' | 'beam' | 'select') => void,
}) {
  const world = worlds[worldAt(stage)]
  const boss = stage % 100 === 0
  const [allies, setAllies] = useState(() => team.map(card => unit(card)))
  const [foes, setFoes] = useState(() => {
    const stolen = lost.filter(entry => entry.stage === stage).map(entry => entry.card)
    const enemyLevel = Math.floor((stage - 1) / 31)
    const scale = (stage === 1 ? .48 : .53 + Math.min(.45, stage / 850)) + difficulty * .17
    const lead = boss ? makeCard(25 + worldAt(stage), enemyLevel) : makeCard((stage + 3 + worldAt(stage) * 3) % Math.min(24, 5 + worldAt(stage) * 5), enemyLevel)
    const cards = stage === 1 && difficulty < 2 ? [lead, makeCard(0)] : [lead, makeCard(4 + worldAt(stage), enemyLevel), makeCard(5 + worldAt(stage), enemyLevel)]
    return [...stolen, ...cards].slice(0, 3).map((card, i) => unit(card, i === 0 && boss ? scale * 1.35 : scale))
  })
  const [actor, setActor] = useState(0)
  const [target, setTarget] = useState(0)
  const [energy, setEnergy] = useState(1)
  const [turn, setTurn] = useState(1)
  const [log, setLog] = useState('选择己方卡牌与攻击目标，然后下达指令。')
  const [ended, setEnded] = useState(false)
  const active = allies[actor]
  const enemy = foes[target]
  function act(action: Action) {
    if (ended || active.hp <= 0 || enemy.hp <= 0 || action === 'skill' && energy < 2) return
    const friendly = allies.map(card => ({ ...card }))
    const hostile = foes.map(card => ({ ...card }))
    const hero = friendly[actor]
    const victim = hostile[target]
    const role = cardInfo(hero.id).role
    let detail = ''
    let weakened = false
    if (action === 'guard') {
      setEnergy(current => Math.min(4, current + 1))
      detail = '架起护盾并积蓄能量'
    } else if (action === 'heal' || action === 'skill' && role === '治疗') {
      const amount = Math.round(hero.max * (role === '治疗' ? .37 : .20))
      const healing = friendly.filter(card => card.hp > 0).sort((a, b) => a.hp / a.max - b.hp / b.max)
      for (const recipient of action === 'skill' ? healing : healing.slice(0, 1)) recipient.hp = Math.min(recipient.max, recipient.hp + amount)
      setEnergy(current => Math.min(4, current + (action === 'skill' ? -2 : 1)))
      detail = '恢复 ' + amount + ' 点生命'
    } else {
      const skill = action === 'skill'
      const damage = Math.max(8, Math.round(hero.atk * (skill ? 1.82 : 1) + (skill ? beamPower(hero) * .21 : 0) - victim.def * .48))
      victim.hp = Math.max(0, victim.hp - damage)
      if (skill && role === '控制') weakened = true
      setEnergy(current => Math.min(4, current + (skill ? -2 : 1)))
      detail = (skill ? cardInfo(hero.id).power : '普通攻击') + '造成 ' + damage + ' 点伤害'
    }
    onSound(action === 'skill' ? 'beam' : action === 'hit' ? 'hit' : 'select')
    const enemyIndex = hostile.findIndex(card => card.hp > 0)
    setFoes(hostile)
    if (enemyIndex < 0) {
      setEnded(true)
      onFinish(true, foes[0])
      return
    }
    const attackers = hostile.filter(card => card.hp > 0)
    const counter = attackers[(turn - 1) % attackers.length]
    const defenders = friendly.filter(card => card.hp > 0)
    const player = action === 'guard' || action === 'skill' && role === '守护'
      ? hero : difficulty >= 2
        ? [...defenders].sort((a, b) => a.hp - b.hp)[0]
        : defenders[(turn - 1) % defenders.length]
    const reduced = player === hero && (action === 'guard' || action === 'skill' && role === '守护')
    const retaliation = weakened ? 0 : Math.max(3, Math.round((counter.atk * (.91 + difficulty * .05) - player.def * .39) * (reduced ? .30 : 1)))
    player.hp = Math.max(0, player.hp - retaliation)
    setAllies(friendly)
    setLog(cardInfo(hero.id).name + ' ' + detail + '。' + (weakened ? '敌方被控制，本回合无法反击。' : cardInfo(player.id).name + '受到 ' + retaliation + ' 点反击伤害。'))
    setTurn(current => current + 1)
    if (victim.hp <= 0) setTarget(enemyIndex)
    if (hero.hp <= 0) setActor(Math.max(0, friendly.findIndex(card => card.hp > 0)))
    if (!friendly.some(card => card.hp > 0)) { setEnded(true); onFinish(false, foes[0]) }
  }

  return <section className="battle-page">
    <div className="experience-top"><button className="control ghost" onClick={onBack}><ArrowLeft size={16} /> 退出战斗</button><div><span className="eyebrow">战役作战</span><h1>{stageName(stage)}</h1></div><span className="chip">{boss ? '首领关卡' : '第 ' + stage + ' 关'}</span></div>
    <div className="card-arena" style={{ backgroundImage: 'linear-gradient(#080e1dc4,#111a2cbb),url(' + artwork(world.art) + ')' }}>
      <div className="arena-side"><span className="eyebrow red"><Crosshair size={15} /> 敌方阵线</span><div className="battle-cards">{foes.map((card, index) => <div className="unit" key={card.uid}>
        <CardFace card={card} compact selected={index === target} disabled={card.hp === 0} onClick={() => setTarget(index)} />
        <Health hp={card.hp} max={card.max} enemy />
      </div>)}</div></div>
      <div className="battle-turn"><span></span><strong>回合 {turn}</strong><span></span></div>
      <div className="arena-side"><div className="battle-cards">{allies.map((card, index) => <div className="unit" key={card.uid}>
        <CardFace card={card} compact selected={index === actor} disabled={card.hp === 0} onClick={() => setActor(index)} />
        <Health hp={card.hp} max={card.max} />
      </div>)}</div><span className="eyebrow"><Shield size={15} /> 我方阵型</span></div>
    </div>
    <div className="battle-command"><div className="energy">战术能量 <strong>{energy}/4</strong><div>{[1, 2, 3, 4].map(n => <i key={n} className={energy >= n ? 'filled' : ''} />)}</div></div>
      {commands.map(({ id, label, detail, icon: Icon }) => <button key={id} className={'command ' + id} disabled={ended || id === 'skill' && energy < 2} onClick={() => act(id)}><Icon size={20} /><span><b>{label}</b><small>{detail}</small></span></button>)}
    </div><div className="battle-log" aria-live="polite">{log}</div>
  </section>
}
