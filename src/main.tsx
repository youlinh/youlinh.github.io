import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { createRoot } from 'react-dom/client'
import { Activity, ArrowDownRight, ArrowLeft, ArrowRight, Box, ChevronRight, CircleHelp, Crosshair, Earth, Flag, Gauge, Gem, Heart, House, Layers3, LockKeyhole, Map, Plus, Radio, Shield, Sparkles, Swords, Target, Trophy, Users, Volume2, VolumeX, X, Zap } from 'lucide-react'
import { CardBattle } from './CardBattle'
import { Fight } from './Fight'
import { createArena, type ArenaInput, type ArenaState, type Loadout } from './arenaEngine'
import { CardFace, Gold, Logo, PackArt, SectionTitle } from './components'
import { artwork } from './assets'
import { beamPower, buyPack, cachedSave, cardInfo, difficultyNames, fuse, loadSave, makeCard, packCaps, packColors, packCounts, packNames, packOdds, packPrices,
  rarities, rewards, roles, settle, sound, stageName, stats, storeSave, worldAt, worlds, type Difficulty, type Owned, type Save } from './game'
import './style.css'

type Page = 'home' | 'collection' | 'shop' | 'map' | 'setup' | 'lobby' | 'card-battle' | 'fight'
type Result = { title: string, message: string, win: boolean | null, mode: 'card' | 'arena' | 'online' }
type Lobby = { code: string, size: number, count: number, host: boolean, id: number }
const lobbyHash = '#multiplayer'
const hostHash = '#multiplayer/host/1v1'
const roomSocket = import.meta.env.VITE_ROOM_SOCKET_URL || (import.meta.env.MODE === 'pages' ? '' :
  (window.location.protocol === 'https:' ? 'wss://' : 'ws://') + window.location.host + '/socket')
const navigation = [
  { id: 'home', label: '指挥部', icon: House },
  { id: 'collection', label: '卡牌收藏', icon: Layers3 },
  { id: 'shop', label: '卡包商城', icon: Box },
  { id: 'map', label: '战役地图', icon: Map },
] as const

function profile(card: Owned): Loadout {
  const info = cardInfo(card.id)
  const value = stats(card)
  return { name: info.name, art: info.art, power: beamPower(card), hp: 115 + Math.round(Math.sqrt(Math.max(0, value.hp - 100)) * 4), attack: Math.round(value.atk * .65 + 10) }
}
function App() {
  const [save, setSave] = useState(cachedSave)
  const current = useRef(save)
  const changed = useRef(false)
  const [connected, setConnected] = useState(navigator.onLine)
  const [page, setPage] = useState<Page>(() => [lobbyHash, hostHash].includes(window.location.hash) ? 'lobby' : 'home')
  const [stage, setStage] = useState(Math.min(400, save.progress))
  const [openedWorld, setOpenedWorld] = useState(worldAt(stage))
  const [role, setRole] = useState('全部')
  const [cardUid, setCardUid] = useState<string | null>(null)
  const [pack, setPack] = useState<number | null>(null)
  const [booster, setBooster] = useState<Owned[]>([])
  const [revealed, setRevealed] = useState<string[]>([])
  const [result, setResult] = useState<Result | null>(null)
  const [help, setHelp] = useState(false)
  const [notice, setNotice] = useState('')
  const [picked, setPicked] = useState(save.squad[0] ?? save.inventory[0].uid)
  const [training, setTraining] = useState(false)
  const [trainingWorld, setTrainingWorld] = useState(0)
  const [roomCode, setRoomCode] = useState('')
  const [roomError, setRoomError] = useState('')
  const [openingRoom, setOpeningRoom] = useState(false)
  const [lobby, setLobby] = useState<Lobby | null>(null)
  const [fight, setFight] = useState<{ state: ArenaState, world: number, id: number, enemy: Owned, player: Owned, online: boolean, campaign: boolean } | null>(null)
  const socket = useRef<WebSocket | null>(null)
  const live = useRef<ArenaState>(null!)
  const noticeTimeout = useRef<number | undefined>(undefined)
  const chosenCard = save.inventory.find(card => card.uid === picked) ?? save.inventory[0]
  const team = save.squad.map(uid => save.inventory.find(card => card.uid === uid)).filter((card): card is Owned => !!card)
  const currentStage = Math.min(save.progress, 400)
  const currentWorld = worlds[worldAt(currentStage)]
  const cleared = Math.min(400, save.progress - 1)
  const activeCard = cardUid && save.inventory.find(card => card.uid === cardUid)
  const duplicate = activeCard && save.inventory.find(card => card.uid !== activeCard.uid && card.id === activeCard.id && card.level === activeCard.level)

  useEffect(() => {
    let alive = true
    void loadSave().then(saved => {
      if (!alive) return
      if (saved && !changed.current) {
        current.current = saved
        setSave(saved)
        setStage(Math.min(saved.progress, 400))
        setOpenedWorld(worldAt(Math.min(saved.progress, 400)))
      }
      if (window.location.hash === hostHash) {
        window.history.replaceState(window.history.state, '', lobbyHash)
        const roster = current.current
        const leader = roster.inventory.find(card => card.uid === roster.squad[0]) ?? roster.inventory[0]
        if (roomSocket) joinRoom('create', 2, leader)
      }
    })
    return () => { alive = false; socket.current?.close(); window.clearTimeout(noticeTimeout.current) }
  }, [])
  useEffect(() => {
    const update = () => setConnected(navigator.onLine)
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update) }
  }, [])
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      if (result) return
      if (booster.length) setBooster([])
      else if (activeCard) setCardUid(null)
      else if (pack !== null) setPack(null)
      else setHelp(false)
    }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [activeCard, booster.length, pack, result])
  function write(next: Save) {
    changed.current = true
    current.current = next
    setSave(next)
    storeSave(next)
  }
  function signal(message: string) {
    setNotice(message)
    window.clearTimeout(noticeTimeout.current)
    noticeTimeout.current = window.setTimeout(() => setNotice(''), 3000)
  }
  function closeRoom() {
    const connection = socket.current
    socket.current = null
    connection?.close()
    setLobby(null)
    setOpeningRoom(false)
    setRoomError('')
  }
  function go(next: Page) {
    if (next !== 'lobby' && next !== 'fight' && socket.current) closeRoom()
    if (next === 'lobby') window.history.replaceState(window.history.state, '', lobbyHash)
    else if ([lobbyHash, hostHash].includes(window.location.hash)) {
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
    }
    setResult(null)
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'instant' })
    sound(current.current.sound)
  }
  function viewMap(index = worldAt(currentStage)) {
    setOpenedWorld(index)
    setStage(index === worldAt(currentStage) ? currentStage : index * 100 + 1)
    go('map')
  }
  function startCard(level = currentStage) {
    setStage(level)
    go('card-battle')
  }
  function startSetup(level = currentStage) {
    setStage(level)
    setTraining(false)
    go('setup')
  }
  function opening(index: number) {
    const purchase = buyPack(current.current, index)
    if (!purchase) { signal('金币不足，完成战役可获得金币。'); return }
    write(purchase.save)
    sound(current.current.sound, 'open')
    setPack(null)
    setRevealed([])
    setBooster(purchase.cards)
  }
  function toggleSquad(card: Owned) {
    const roster = current.current
    const equipped = roster.squad.includes(card.uid)
    if (equipped && roster.squad.length === 1) { signal('至少保留一张出战卡牌。'); return }
    if (!equipped && roster.squad.length >= 3) { signal('编队已满，请先卸下一张卡牌。'); return }
    write({ ...roster, squad: equipped ? roster.squad.filter(uid => uid !== card.uid) : [...roster.squad, card.uid] })
    sound(roster.sound)
  }
  function merge(uid: string) {
    const upgraded = fuse(current.current, uid)
    if (!upgraded) return
    write(upgraded)
    sound(upgraded.sound, 'open')
    signal('合成成功，卡牌提升 1 级。')
  }
  function finishCard(win: boolean, enemy: Owned) {
    const resolved = settle(current.current, stage, win, enemy, team.map(card => card.uid))
    write(resolved.save)
    if (win) sound(resolved.save.sound, 'win')
    setResult({ ...resolved, win, mode: 'card' })
  }
  function startArena() {
    const combatWorld = training ? trainingWorld : worldAt(stage)
    const stolen = !training && save.lost.find(entry => entry.stage === stage)
    const enemyLevel = training ? 0 : Math.floor((stage - 1) / 25)
    const enemy = stolen ? stolen.card : makeCard(!training && stage % 100 === 0 ? 25 + combatWorld : [4, 10, 9, 17][combatWorld], enemyLevel)
    const opponent = profile(enemy)
    const diff = training ? 0 : save.difficulty
    const loadouts = [profile(chosenCard), { ...opponent, hp: Math.round(opponent.hp * (.87 + diff * .13 + (stage % 100 === 0 && !training ? .15 : 0))), attack: Math.round(opponent.attack * (.80 + diff * .13)) }]
    setFight({ state: createArena(loadouts, diff), world: combatWorld, id: 0, enemy, player: chosenCard, online: false, campaign: !training })
    go('fight')
  }
  function finishArena(win: boolean | null) {
    if (!fight) return
    if (win) sound(current.current.sound, 'win')
    if (!fight.campaign || win === null) {
      setResult({ title: win === null ? '战斗平局' : win ? '战斗胜利' : '战斗失败', message: fight.online ? '本场联机对抗已结束。' : fight.campaign ? '双方战力持平，战役进度保留。' : '训练已结束。', win, mode: fight.online ? 'online' : 'arena' })
      return
    }
    const resolved = settle(current.current, stage, win, fight.enemy, [fight.player.uid])
    write(resolved.save)
    setResult({ ...resolved, win, mode: 'arena' })
  }
  const sendInput = useCallback((input: ArenaInput) => {
    const connection = socket.current
    if (connection?.readyState === WebSocket.OPEN && connection.bufferedAmount < 8192) connection.send(JSON.stringify({ type: 'input', ...input }))
  }, [])
  function joinRoom(mode: 'create' | 'join', size = 2, player = chosenCard) {
    if (!roomSocket || socket.current) return
    setOpeningRoom(true)
    setRoomError('')
    const connection = new WebSocket(roomSocket)
    socket.current = connection
    connection.onopen = () => connection.send(JSON.stringify({ type: mode, size, code: roomCode, loadout: profile(player) }))
    connection.onmessage = event => {
      if (socket.current !== connection) return
      const data = JSON.parse(event.data)
      if (data.type === 'lobby') {
        setLobby(data)
        setOpeningRoom(false)
      } else if (data.type === 'start') {
        live.current = data.state
        setFight({ state: data.state, world: 0, id: data.id, enemy: makeCard(4), player, online: true, campaign: false })
        setPage('fight')
        window.scrollTo({ top: 0, behavior: 'instant' })
      } else if (data.type === 'state') live.current = data.state
      else if (data.type === 'error') {
        socket.current = null
        connection.close()
        setRoomError(data.message)
        setOpeningRoom(false)
      }
    }
    connection.onclose = () => {
      if (socket.current !== connection) return
      socket.current = null
      setLobby(null)
      setOpeningRoom(false)
      setRoomError('房间连接已断开，请重试。')
      setPage(previous => previous === 'fight' ? 'lobby' : previous)
    }
    connection.onerror = () => setRoomError('房间服务暂时无法连接。')
  }
  const activeNav = page === 'card-battle' ? 'map' : page
  const packRank = pack === null ? 0 : packCaps[pack]

  return <div className="app">
    <header className="topbar"><div className="header-inner">
      <button className="brand" onClick={() => go('home')} aria-label="星铠纪元 · 指挥部"><Logo /><span><strong>星铠纪元</strong><small>ASTRAL ARMOR</small></span></button>
      <nav aria-label="主导航">{navigation.map(({ id, label, icon: Icon }) => <button key={id} className={activeNav === id ? 'active' : ''} aria-current={activeNav === id ? 'page' : undefined} onClick={() => id === 'map' ? viewMap() : go(id)}><Icon size={16} />{label}</button>)}</nav>
      <div className="header-utilities"><Gold amount={save.gold} /><button className="icon-button" aria-label={save.sound ? '关闭声音' : '开启声音'} title={save.sound ? '关闭声音' : '开启声音'} onClick={() => { write({ ...current.current, sound: !current.current.sound }); sound(current.current.sound) }}>{save.sound ? <Volume2 size={19} /> : <VolumeX size={19} />}</button></div>
    </div></header>
    <main className="container">
      {page === 'home' && <>
        <div className="home-status"><span><Activity size={15} /> 作战指挥部</span><span className={connected ? "" : "offline"}><i /> {connected ? "系统在线" : "离线模式"}</span></div>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-kicker"><i /> {cleared === 400 ? '全线告捷' : '战役 0' + (worldAt(currentStage) + 1) + ' / ' + currentWorld.name}</span>
            <h1>星铠<span>纪元</span></h1>
            <p className="hero-tagline">卡牌传奇 · 终极之战</p>
            <p className="hero-description">集结星铠战士。夺回失守的四大战区。</p>
            <div className="hero-actions"><button className="control primary" onClick={() => startCard()}><Swords size={18} />{cleared === 400 ? '重战首领' : cleared ? '继续战役' : '开启战役'}<ArrowRight size={17} /></button><button className="control glass" onClick={() => startSetup()}><Crosshair size={18} /> 手动格斗</button></div>
          </div>
          <div className="hero-coordinate"><span><Target size={14} /> 当前目标</span><strong>{String(currentStage).padStart(2, '0')} <i>/</i> {stageName(currentStage)}</strong></div>
          <div className="hero-bottom-line"><span /></div>
        </section>

        <section className="home-section">
          <SectionTitle title="作战模式" action={<button className="text-link" onClick={() => viewMap()}>查看战役地图 <ArrowRight size={15} /></button>} />
          <div className="mode-grid">
            <button className="mode-tile mode-card" onClick={() => startCard()}><span className="mode-icon"><Swords size={20} /></span><span className="mode-copy"><strong>卡牌战斗</strong><small>布阵、释放技能，挑战四大战区</small></span><ArrowDownRight className="mode-arrow" size={21} /></button>
            <button className="mode-tile mode-arena" onClick={() => startSetup()}><span className="mode-icon"><Crosshair size={20} /></span><span className="mode-copy"><strong>手动格斗</strong><small>变身迎战，体验 3D 实时格斗</small></span><ArrowDownRight className="mode-arrow" size={21} /></button>
            <button className="mode-tile mode-online" onClick={() => go('lobby')}><span className="mode-icon"><Users size={20} /></span><span className="mode-copy"><strong>多人对战</strong><small>{roomSocket ? '创建或加入 1V1 / 2V2 房间' : '通过独立房间服务联机'}</small></span><ArrowDownRight className="mode-arrow" size={21} /></button>
          </div>
        </section>

        <div className="home-bottom">
          <section className="home-section squad-section">
            <SectionTitle label={'已部署 ' + team.length + ' / 3'} title="星铠小队" action={<button className="text-link" onClick={() => go('collection')}>管理卡牌 <ArrowRight size={15} /></button>} />
            <div className="squad-grid">{team.map(card => <CardFace card={card} key={card.uid} onClick={() => setCardUid(card.uid)} />)}
              {Array.from({ length: 3 - team.length }, (_, i) => <button key={i} className="empty-card" onClick={() => go('collection')}><Plus size={23} /> 添加出战卡牌</button>)}</div>
          </section>
          <section className="home-section progress-section">
            <SectionTitle title="战役进度" />
            <div className="progress-panel"><div className="progress-value"><span>已通关</span><strong>{cleared}<small> / 400</small></strong></div><div className="progress-track"><div style={{ width: cleared / 4 + '%' }} /></div>
              {worlds.map((world, i) => <button className="progress-world" key={world.art} onClick={() => viewMap(i)}><span className={'world-dot ' + (save.progress > i * 100 ? 'unlocked' : '')} />{world.name}<small>{Math.max(0, Math.min(100, cleared - i * 100))} / 100</small>{save.progress > i * 100 ? <ChevronRight size={15} /> : <LockKeyhole size={13} />}</button>)}</div>
          </section>
        </div>
      </>}

      {page === 'collection' && <section>
        <div className="page-heading"><span className="eyebrow"><Layers3 size={15} /> 星铠档案</span><h1>卡牌收藏</h1><p>配置最多三张出战卡牌。两张同名、同等级的卡可合成升级。</p></div>
        <div className="content-toolbar"><div className="filters">{['全部', ...roles].map(item => <button key={item} className={role === item ? 'active' : ''} onClick={() => setRole(item)}>{item}</button>)}</div><span>{save.inventory.length} 张卡牌 · {team.length} / 3 已出战</span></div>
        <div className="collection-grid">{save.inventory.filter(card => role === '全部' || cardInfo(card.id).role === role).map(card =>
          <CardFace key={card.uid} card={card} onClick={() => setCardUid(card.uid)} badge={save.squad.includes(card.uid) ? <span className="card-level">出战 · LV. {card.level}</span> : undefined} />)}</div>
        {save.inventory.every(card => role !== '全部' && cardInfo(card.id).role !== role) && <p className="empty-state">当前没有此类型的卡牌。</p>}
      </section>}

      {page === 'shop' && <section>
        <div className="page-heading"><span className="eyebrow"><Box size={15} /> 星港补给站</span><h1>卡包商城</h1><p>使用战役金币兑换 1–10 级卡包。每一级独立累计保底。</p></div>
        <div className="pack-grid">{packNames.map((name, index) => <button className="pack-tile" key={name} onClick={() => setPack(index)} style={{ '--pack-tone': packColors[index] } as CSSProperties}>
          <PackArt level={index + 1} /><span className="pack-meta"><strong>{name}</strong><small>{packCounts[index]} 张 · 最高 {rarities[packCaps[index]]}</small></span><Gold amount={packPrices[index]} />
        </button>)}</div>
      </section>}

      {page === 'map' && <section>
        <div className="page-heading"><span className="eyebrow"><Earth size={15} /> 四大战区</span><h1>战役地图</h1><p>每个战区 100 关，首通最终关卡可获得专属首领卡牌。</p></div>
        <div className="world-grid">{worlds.map((world, index) => <button className={'world-tile ' + (openedWorld === index ? 'active' : '')} key={world.art}
          style={{ '--world-tone': world.color, '--world-image': 'url(' + artwork(world.art) + ')' } as CSSProperties} onClick={() => { setOpenedWorld(index); setStage(index === worldAt(currentStage) ? currentStage : index * 100 + 1) }}>
          <span className="eyebrow">{world.en}</span><strong>{world.name}</strong><small>第 {index * 100 + 1}–{(index + 1) * 100} 关 {save.progress <= index * 100 && <LockKeyhole size={13} />}</small></button>)}</div>
        <div className="map-panel">
          <div className="map-heading"><div><h2>{worlds[openedWorld].name}</h2><p>{worlds[openedWorld].boss} · 最终首领</p></div>
            <label className="difficulty"><Gauge size={17} /><select aria-label="战役难度" value={save.difficulty} onChange={event => write({ ...current.current, difficulty: Number(event.target.value) as Difficulty })}>{difficultyNames.map((name, i) => <option key={name} value={i}>{name} · {rewards[i]} 金币</option>)}</select></label></div>
          <div className="stage-grid">{Array.from({ length: 100 }, (_, i) => {
            const level = openedWorld * 100 + i + 1
            return <button className={(stage === level ? 'picked ' : '') + (level < save.progress ? 'done ' : '') + (i === 99 ? 'boss' : '')} key={level} disabled={level > save.progress} onClick={() => setStage(level)} aria-label={'第 ' + level + ' 关' + (i === 99 ? '（首领）' : '')}>{i === 99 && <Trophy size={12} />}{level}</button>
          })}</div>
          <div className="map-footer"><div><strong>第 {stage} 关 · {stageName(stage)}</strong>{save.lost.some(entry => entry.stage === stage) && <small>本关可夺回曾经失去的卡牌。</small>}</div>
            <button className="control ghost" disabled={stage > save.progress} onClick={() => startSetup(stage)}><Crosshair size={17} /> 手动格斗</button><button className="control primary" disabled={stage > save.progress} onClick={() => startCard(stage)}><Swords size={17} /> 开始战斗</button></div>
        </div>
      </section>}

      {(page === 'setup' || page === 'lobby') && <section>
        <div className="page-heading"><span className="eyebrow">{page === 'lobby' ? <Users size={16} /> : <Crosshair size={16} />} 竞技场</span><h1>{page === 'lobby' ? '多人对战' : '手动格斗'}</h1>
          <p>{page === 'lobby' ? (roomSocket ? '用房间码邀请好友。空位由 AI 补齐。' : '连接房间服务后可邀请好友。') : '选择星铠战士，进入 3D 竞技场。触屏游玩时建议横屏。'}</p></div>
        <div className="setup-layout"><div className="setup-team"><h2>选择战士</h2><div className="setup-grid">{save.inventory.map(card =>
          <CardFace key={card.uid} card={card} compact selected={chosenCard.uid === card.uid} disabled={!!lobby || openingRoom} onClick={() => setPicked(card.uid)} />)}</div></div>
          {page === 'setup' ? <div className="setup-panel">
            <h2>战斗设置</h2>
            <div className="filters"><button className={!training ? 'active' : ''} onClick={() => setTraining(false)}>战役</button><button className={training ? 'active' : ''} onClick={() => setTraining(true)}>自由训练</button></div>
            {training ? <label className="field">训练场地 <select value={trainingWorld} onChange={event => setTrainingWorld(Number(event.target.value))}>{worlds.map((world, index) => <option key={world.art} value={index}>{world.name}</option>)}</select></label> :
              <p>第 {stage} 关 · {stageName(stage)}<br />{difficultyNames[save.difficulty]}难度 · {rewards[save.difficulty]} 金币</p>}
            <div className="mini-stats"><span><Zap size={17} /> 光线强度 {beamPower(chosenCard)}</span><span><Shield size={17} /> 1V1</span></div>
            <button className="control primary wide" onClick={startArena}><Crosshair size={17} /> 进入竞技场 <ArrowRight size={17} /></button>
          </div> : <div className="setup-panel">
            <h2>{lobby ? '对战房间' : '房间大厅'}</h2>
            {lobby ? <><div className="room-code">{lobby.code}</div><p>{lobby.size === 4 ? '2V2' : '1V1'} · {lobby.count}/{lobby.size} 位玩家</p>
              <button className="control ghost wide" onClick={async () => {
                try { await navigator.clipboard.writeText(lobby.code); signal('房间码已复制。') }
                catch { signal('房间码 ' + lobby.code) }
              }}>复制房间码</button>
              {lobby.host ? <button className="control primary wide" onClick={() => socket.current?.send(JSON.stringify({ type: 'start' }))}><Swords size={17} /> 开始对战</button> : <p>等待房主开始对战。</p>}
              <button className="text-link" onClick={closeRoom}>离开房间</button>
            </> : roomSocket ? <>
              <div className="room-buttons"><button className="control primary" disabled={openingRoom} onClick={() => joinRoom('create', 2)}><Plus size={17} /> 创建 1V1</button>
                <button className="control ghost" disabled={openingRoom} onClick={() => joinRoom('create', 4)}><Plus size={17} /> 创建 2V2</button></div>
              <form className="enter-room" onSubmit={event => { event.preventDefault(); joinRoom('join') }}><label htmlFor="room-code">房间码</label><div><input id="room-code" inputMode="numeric" autoComplete="off" placeholder="输入 6 位房间码" value={roomCode} maxLength={6} onChange={event => setRoomCode(event.target.value.replace(/\D/g, ''))} /><button className="control ghost" disabled={openingRoom || roomCode.length !== 6}>加入</button></div></form>
              {openingRoom && <p role="status">正在连接房间服务…</p>}
            </> : <><p>当前 GitHub Pages 版提供单人战役与格斗训练。多人房间需要独立部署 WebSocket 服务。</p><button className="control primary wide" onClick={() => startSetup()}><Crosshair size={17} /> 进入单人格斗</button></>}
            {roomError && <p className="error" role="alert">{roomError}</p>}
          </div>}
        </div>
      </section>}

      {page === 'card-battle' && <CardBattle key={stage} team={team} stage={stage} difficulty={save.difficulty} lost={save.lost} onBack={() => go('home')} onFinish={finishCard} onSound={type => sound(current.current.sound, type)} />}
      {page === 'fight' && fight && <Fight start={fight.state} live={fight.online ? live : undefined} send={fight.online ? sendInput : undefined}
        playerId={fight.id} world={fight.world} audio={save.sound} onBack={() => go(fight.online ? 'home' : 'setup')} onFinish={finishArena} />}
    </main>
    <footer className="footer"><div><Logo size={22} /><span>星铠纪元</span></div><button className="text-link" onClick={() => setHelp(true)}><CircleHelp size={16} /> 作战手册</button></footer>

    {activeCard && <div className="overlay" onClick={() => setCardUid(null)}><section className="dialog card-dialog" role="dialog" aria-modal="true" aria-label="卡牌详情" onClick={event => event.stopPropagation()}>
      <button className="icon-button close" aria-label="关闭卡牌详情" onClick={() => setCardUid(null)}><X size={21} /></button>
      <CardFace card={activeCard} />
      <div><span className="eyebrow">{cardInfo(activeCard.id).title} · {cardInfo(activeCard.id).treatment}</span><h2>{cardInfo(activeCard.id).name}</h2>
        <p>必杀技 · {cardInfo(activeCard.id).power}</p>
        <div className="mini-stats"><span><Swords size={16} /> {stats(activeCard).atk}</span><span><Shield size={16} /> {stats(activeCard).def}</span><span><Heart size={16} /> {stats(activeCard).hp}</span><span><Zap size={16} /> {beamPower(activeCard)}</span></div>
        <div className="dialog-actions"><button className="control ghost" onClick={() => toggleSquad(activeCard)}>{save.squad.includes(activeCard.uid) ? '移出编队' : '加入编队'}</button>
          <button className="control primary" disabled={!duplicate || activeCard.level >= 100} onClick={() => merge(activeCard.uid)}><Sparkles size={17} /> 合成升级</button></div>
        <p className="muted">{activeCard.level >= 100 ? '已达到最高等级。' : duplicate ? '合成将消耗一张同名同级卡牌。' : '需要另一张同名且同等级的卡牌。'}</p>
      </div>
    </section></div>}

    {pack !== null && <div className="overlay" onClick={() => setPack(null)}><section className="dialog pack-dialog" role="dialog" aria-modal="true" aria-label="卡包详情" onClick={event => event.stopPropagation()} style={{ '--pack-tone': packColors[pack] } as CSSProperties}>
      <button className="icon-button close" aria-label="关闭卡包详情" onClick={() => setPack(null)}><X size={21} /></button>
      <PackArt level={pack + 1} /><div><span className="eyebrow">补给包 LV. {pack + 1}</span><h2>{packNames[pack]}</h2><p>包含 {packCounts[pack]} 张卡牌 · 最高 {rarities[packRank]}</p><p className="muted">保底进度 {save.pity[pack]} / 7。连续 7 包未获得 {rarities[packRank === 24 ? 23 : packRank]}{packRank === 24 ? '或隐藏品质' : ''}，下一包保底。</p>
        <details><summary>逐张抽取概率</summary><div className="odds">{packOdds(pack).map((odd, i) => <span key={i}>{rarities[i]} <b>{odd < .01 ? '<0.01' : odd.toFixed(2)}%</b></span>)}</div></details>
        <button className="control primary wide" disabled={save.gold < packPrices[pack]} onClick={() => opening(pack)}><Gem size={17} /> {save.gold < packPrices[pack] ? '金币不足' : '拆开卡包'} <Gold amount={packPrices[pack]} /></button>
      </div>
    </section></div>}

    {booster.length > 0 && <div className="overlay"><section className="dialog reveal-dialog" role="dialog" aria-modal="true" aria-label="拆包结果"><button className="icon-button close" aria-label="关闭拆包结果" onClick={() => setBooster([])}><X size={21} /></button>
      <span className="eyebrow">星港补给</span><h2>{revealed.length === booster.length ? '卡牌已收入收藏' : '点击翻开卡牌'}</h2>
      <div className="reveal-grid">{booster.map(card => revealed.includes(card.uid) ? <div className="revealed" key={card.uid}><CardFace card={card} compact /></div> :
        <button className="card-back" key={card.uid} aria-label="翻开卡牌" onClick={() => { setRevealed([...revealed, card.uid]); sound(save.sound, 'open') }}><Logo size={48} /></button>)}</div>
      <div className="dialog-actions"><button className="control ghost" onClick={() => { setBooster([]); go('collection') }}><Layers3 size={17} /> 查看收藏</button>
        <button className="control primary" onClick={() => { if (revealed.length === booster.length) setBooster([]); else { setRevealed(booster.map(card => card.uid)); sound(save.sound, 'open') } }}>{revealed.length === booster.length ? '完成' : '全部翻开'}</button></div>
    </section></div>}

    {result && <div className="overlay"><section className={'dialog result-dialog ' + (result.win ? 'victory' : '')} role="dialog" aria-modal="true" aria-label={result.title}>
      <div className="result-icon">{result.win ? <Trophy size={39} /> : <Flag size={37} />}</div><h2>{result.title}</h2><p>{result.message}</p>
      <div className="dialog-actions"><button className="control ghost" onClick={() => { if (result.mode === 'online') closeRoom(); go(result.mode === 'online' ? 'lobby' : 'home') }}><ArrowLeft size={17} /> {result.mode === 'online' ? '返回大厅' : '返回指挥部'}</button>
        {result.mode === 'card' && <button className="control primary" onClick={() => { if (result.win && stage < 400) { startCard(Math.min(stage + 1, current.current.progress)); } else { go('map'); setOpenedWorld(worldAt(stage)); } }}>{result.win && stage < 400 ? '下一关' : '战役地图'} <ArrowRight size={17} /></button>}
        {result.mode === 'arena' && <button className="control primary" onClick={() => { if (fight?.campaign) startSetup(result.win ? currentStage : stage); else go('setup') }}>再次出战 <ArrowRight size={17} /></button>}
      </div>
    </section></div>}

    {help && <div className="overlay" onClick={() => setHelp(false)}><section className="dialog help-dialog" role="dialog" aria-modal="true" aria-label="作战手册" onClick={event => event.stopPropagation()}>
      <button className="icon-button close" aria-label="关闭作战手册" onClick={() => setHelp(false)}><X size={21} /></button><span className="eyebrow"><Radio size={15} /> 指挥部通讯</span><h2>作战手册</h2>
      <dl><dt>卡牌战斗</dt><dd>选择一张己方卡牌和一个敌方目标，再选择攻击、防御、治疗或必杀。敌人会在每个回合反击。</dd>
        <dt>卡牌成长</dt><dd>两张同名同等级卡可合成，最高 100 级。每级分别增加 8% 基础攻击、6% 防御和 10% 生命。</dd>
        <dt>格斗修复</dt><dd>每场格斗可使用一次修复胶囊，恢复最多 25% 的最大生命。按 E 或点击修复即可使用。</dd>
        <dt>对波与连点</dt><dd>光线强度为卡牌等级加上稀有度档位 × 10。双方同时使用光线时，强者获胜。同强度时连续点击或按 F。</dd>
        <dt>战败夺回</dt><dd>第 2 关起失败可能失去一张出战卡。首关和最后一张卡受到保护。再次通关可夺回原卡。</dd>
        <dt>游戏存档</dt><dd>金币、卡牌和战役进度在当前浏览器自动保存。联机房间使用房间码，无需游戏账号。</dd></dl>
    </section></div>}
    {notice && <div className="toast" role="status"><Activity size={17} />{notice}</div>}
  </div>
}

createRoot(document.getElementById('root')!).render(<App />)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => { void navigator.serviceWorker.register(import.meta.env.BASE_URL + 'sw.js').catch(() => {}) })
}
