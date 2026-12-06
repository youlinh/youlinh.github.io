import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Bolt, Footprints, Hand, HeartPulse, Shield, Sparkles, Wind } from 'lucide-react'
import { blankInput, stepArena, type ArenaInput, type ArenaState } from './arenaEngine'
import { Health } from './components'
import { sound, worlds } from './game'
import { artwork } from './assets'

type Action = NonNullable<ArenaInput['action']>
const controls = [
  { action: 'punch', key: 'J', label: '拳击', icon: Hand, cost: 0 },
  { action: 'kick', key: 'K', label: '踢击', icon: Footprints, cost: 0 },
  { action: 'dash', key: 'L', label: '闪避', icon: Wind, cost: 0 },
  { action: 'beam', key: 'I', label: '光线', icon: Bolt, cost: 40 },
  { action: 'burst', key: 'U', label: '必杀', icon: Sparkles, cost: 80 },
] as const
const inputKeys = new Set(['w', 'a', 's', 'd', 'arrowup', 'arrowleft', 'arrowdown', 'arrowright', ' ', 'shift', 'j', 'k', 'l', 'i', 'u', 'f', 'e'])

export function Fight({ start, live, send, playerId, world, audio, onBack, onFinish }: {
  start: ArenaState, live?: { current: ArenaState }, send?: (input: ArenaInput) => void, playerId: number, world: number,
  audio: boolean, onBack: () => void, onFinish: (win: boolean | null) => void,
}) {
  const canvas = useRef<HTMLDivElement>(null)
  const positions = useRef(start)
  const held = useRef(new Set<string>())
  const action = useRef<Action | undefined>(undefined)
  const tap = useRef(false)
  const completion = useRef(onFinish)
  completion.current = onFinish
  const audioEnabled = useRef(audio)
  audioEnabled.current = audio
  const [hud, setHud] = useState(start)
  const [fallback, setFallback] = useState(false)
  const [ready, setReady] = useState(false)
  const me = hud.fighters[playerId]
  function press(key: string) {
    held.current.add(key)
    const command = controls.find(control => control.key.toLowerCase() === key)
    if (command) action.current = command.action
    if (key === ' ') action.current = 'jump'
    if (key === 'f') tap.current = true
    if (key === 'e') action.current = 'repair'
  }
  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase()
      if (!inputKeys.has(key) || event.ctrlKey || event.metaKey || event.altKey) return
      event.preventDefault()
      if (!event.repeat) press(key)
    }
    const up = (event: KeyboardEvent) => held.current.delete(event.key.toLowerCase())
    const blur = () => held.current.clear()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [])
  useEffect(() => {
    let frame = 0
    let active = true
    let dispose: (() => void) | undefined
    let done = false
    let last = 0
    let accumulator = 0
    let snapshotTime = 0
    let soundEvent = -1
    void (async () => {
      let draw: ((state: ArenaState, time: number) => void) | undefined
      try {
        const { mountArena } = await import('./arenaView')
        if (!active || !canvas.current) return
        const out = mountArena(canvas.current, start, world, () => setFallback(true))
        draw = out?.render
        dispose = out?.dispose
      } catch {
        if (active) setFallback(true)
      }
      if (!active) return
      setReady(true)
      function tick(ms: number) {
        const time = ms / 1000
        if (!last) last = time
        accumulator += Math.min(.25, time - last)
        last = time
        const state = live?.current ?? positions.current
        while (accumulator >= 1 / 30) {
          accumulator -= 1 / 30
          const key = held.current
          const input = {
            ...blankInput,
            x: Number(key.has('arrowright') || key.has('d')) - Number(key.has('arrowleft') || key.has('a')),
            z: Number(key.has('arrowdown') || key.has('s')) - Number(key.has('arrowup') || key.has('w')),
            guard: key.has('shift'), action: action.current, tap: tap.current,
          }
          action.current = undefined
          tap.current = false
          if (send) send(input)
          else stepArena(state, new Map([[playerId, input]]), 1 / 30)
        }
        draw?.(state, time)
        if (time - snapshotTime > .075 || !done && state.winner !== null) {
          snapshotTime = time
          setHud({ ...state, fighters: state.fighters.map(fighter => ({ ...fighter })), clash: state.clash ? { ...state.clash, taps: [...state.clash.taps] } : null })
          for (const event of state.events) {
            if (event.nonce <= soundEvent) continue
            soundEvent = event.nonce
            if (event.type === 'beam' || event.type === 'clash' || event.type === 'burst' || event.type === 'transform') sound(audioEnabled.current, 'beam')
            else if (event.type === 'repair') sound(audioEnabled.current, 'select')
            else if (event.type !== 'shield') sound(audioEnabled.current, 'hit')
          }
          if (state.winner !== null && !done) {
            done = true
            completion.current(state.winner === -1 ? null : state.winner === state.fighters[playerId].team)
          }
        }
        if (active && !done) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })()
    return () => {
      active = false
      cancelAnimationFrame(frame)
      dispose?.()
    }
  }, [live, playerId, send, start, world])
  function hold(event: PointerEvent<HTMLButtonElement>, key: string) {
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    press(key)
  }
  const team = (side: number) => hud.fighters.filter(fighter => fighter.team === side)
  function pointerKey(key: string) {
    return {
      onPointerDown: (event: PointerEvent<HTMLButtonElement>) => hold(event, key),
      onPointerUp: () => held.current.delete(key), onPointerCancel: () => held.current.delete(key), onLostPointerCapture: () => held.current.delete(key),
    }
  }
  return <section className="fight-page">
    <div className="experience-top"><button className="control ghost" onClick={onBack}><ArrowLeft size={16} /> 退出竞技场</button><div><span className="eyebrow">{live ? '联机对抗' : '手动格斗'}</span><h1>{worlds[world].name}</h1></div><span className="chip">{hud.fighters.length === 4 ? '2V2' : '1V1'}</span></div>
    <div className="three-arena">
      <div ref={canvas} className="arena-canvas" />
      {fallback && <div className="arena-fallback" style={{ backgroundImage: 'url(' + artwork(worlds[world].art) + ')' }}>{hud.fighters.map(fighter => <div key={fighter.id} style={{ left: (50 + fighter.x * 3.1) + '%', top: (63 + fighter.z * 2.4 - fighter.y * 7) + '%', opacity: fighter.hpNow ? 1 : .25, backgroundImage: 'url(' + artwork(fighter.art) + ')' }} />)}</div>}
      <div className="fight-hud">
        <div>{team(0).map(fighter => <div className="fighter-hud" key={fighter.id}><span>{fighter.name}{fighter.id === playerId ? ' · 你' : ''}</span><Health hp={fighter.hpNow} max={fighter.hp} /></div>)}</div>
        <strong className="fight-clock">{Math.ceil(hud.time)}</strong>
        <div>{team(1).map(fighter => <div className="fighter-hud" key={fighter.id}><span>{fighter.name}{fighter.id === playerId ? ' · 你' : ''}</span><Health hp={fighter.hpNow} max={fighter.hp} enemy /></div>)}</div>
      </div>
      {!ready && <div className="arena-count"><strong>正在进入竞技场</strong></div>}
      {ready && hud.countdown > 0 && <div className="arena-count"><strong>{Math.ceil(hud.countdown)}</strong><span>变身序列启动</span></div>}
      {hud.clash && <div className="clash"><strong>光线对波</strong><span>{hud.clash.taps[0]} · {hud.clash.taps[1]}</span><button className="control primary" onClick={() => { tap.current = true }}>连点蓄力 <kbd>F</kbd></button></div>}
      {me.combo > 1 && !hud.clash && <div className="combo">{me.combo} 连击</div>}
    </div>
    <div className="fight-controls">
      <div className="movement" aria-label="移动方向">
        {([['arrowleft', ArrowLeft, '左'], ['arrowup', ArrowUp, '前'], ['arrowdown', ArrowDown, '后'], ['arrowright', ArrowRight, '右']] as const).map(([key, Icon, label]) =>
          <button key={key} className="control ghost square" aria-label={label} {...pointerKey(key)}><Icon size={18} /></button>)}
      </div>
      <div className="fight-energy"><Bolt size={17} /> {Math.floor(me.energy)}% <span><i style={{ width: me.energy + '%' }} /></span></div>
      <div className="fight-actions">
        <button className="control ghost repair" disabled={!me.repair || me.hpNow >= me.hp} aria-label="修复胶囊" title="修复胶囊 · 每场可用一次，恢复 25% 生命" onClick={() => { action.current = 'repair' }}><HeartPulse size={17} /> 修复 <kbd>E</kbd></button>
        <button className="control ghost" {...pointerKey('shift')}><Shield size={17} /> 防御 <kbd>Shift</kbd></button>
        <button className="control ghost" onClick={() => { action.current = 'jump' }}><ArrowUp size={17} /> 跳跃 <kbd>Space</kbd></button>
        {controls.map(({ action: move, key, label, icon: Icon, cost }) => <button key={move} className={'control ' + (cost ? 'primary' : 'ghost')} disabled={me.energy < cost} onClick={() => { action.current = move }}><Icon size={17} /> {label} <kbd>{key}</kbd></button>)}
      </div>
    </div>
    <p className="keyboard-help">W A S D 或方向键移动 · E 使用一次修复胶囊 · 连续命中可触发连击 · 同强度光线对波时按 F 或连续点击蓄力</p>
  </section>
}
