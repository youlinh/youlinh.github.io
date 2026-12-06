import { createServer } from 'node:http'
import { createReadStream, statSync } from 'node:fs'
import { extname, isAbsolute, relative, resolve } from 'node:path'
import { randomInt } from 'node:crypto'
import { WebSocket, WebSocketServer } from 'ws'
import { blankInput, botLoadouts, createArena, stepArena } from '../src/arenaEngine.ts'

const root = resolve(import.meta.dirname, '../dist')
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json', '.png': 'image/png' }
const server = createServer((req, res) => {
  try {
    const route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    const file = resolve(root, '.' + (route === '/' ? '/index.html' : route))
    const fromRoot = relative(root, file)
    if (fromRoot.startsWith('..') || isAbsolute(fromRoot) || !statSync(file).isFile()) throw new Error('Not found')
    res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream', 'Cache-Control': route.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' })
    if (req.method === 'HEAD') res.end()
    else createReadStream(file).pipe(res)
  } catch {
    res.writeHead(404).end('Not found')
  }
})
const sockets = new WebSocketServer({ server, path: '/socket', maxPayload: 4096 })
const rooms = new Map()
const actions = new Set(['punch', 'kick', 'dash', 'jump', 'beam', 'burst', 'repair'])
const arts = new Set(['crimson', 'violet', 'gold', 'teal', 'ember', 'void'])
const clamp = (value, min, max, fallback) => Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback
const send = (socket, value) => { if (socket.readyState === WebSocket.OPEN) socket.send(JSON.stringify(value)) }
const profile = data => ({
  name: typeof data?.name === 'string' ? data.name.slice(0, 24) : '星铠战士',
  art: arts.has(data?.art) ? data.art : 'crimson',
  power: clamp(data?.power, 0, 340, 0), hp: clamp(data?.hp, 100, 650, 125), attack: clamp(data?.attack, 15, 150, 31),
})
function lobby(room) {
  for (const [socket, player] of room.players) send(socket, { type: 'lobby', code: room.code, size: room.size, count: room.players.size, host: socket === room.host, id: player.id })
}
function leave(socket) {
  const room = socket.room
  if (!room) return
  room.players.delete(socket)
  if (room.host === socket) room.host = room.players.keys().next().value
  if (room.players.size === 0) rooms.delete(room.code)
  else if (!room.state) lobby(room)
  socket.room = undefined
}
sockets.on('connection', socket => {
  socket.alive = true
  socket.on('pong', () => { socket.alive = true })
  socket.on('close', () => leave(socket))
  socket.on('error', () => leave(socket))
  socket.on('message', raw => {
    let data
    try { data = JSON.parse(raw) } catch { return }
    if (!data || typeof data !== 'object') return
    if (data.type === 'create' || data.type === 'join') {
      if (socket.room) return
      let room
      if (data.type === 'create') {
        if (rooms.size >= 250) { send(socket, { type: 'error', message: '房间容量已满，请稍后再试。' }); return }
        let code
        do { code = String(randomInt(100000, 1000000)) } while (rooms.has(code))
        room = { code, host: socket, size: data.size === 4 ? 4 : 2, players: new Map(), state: null }
        rooms.set(code, room)
      } else room = rooms.get(String(data.code))
      if (!room || room.state || room.players.size >= room.size) {
        send(socket, { type: 'error', message: '房间不存在、已满员或已经开战。' })
        return
      }
      socket.room = room
      const occupied = new Set([...room.players.values()].map(player => player.id))
      const id = Array.from({ length: room.size }, (_, i) => i).find(i => !occupied.has(i))
      room.players.set(socket, { id, profile: profile(data.loadout), input: { ...blankInput }, updated: Date.now() })
      lobby(room)
    } else if (data.type === 'leave') leave(socket)
    else {
      const room = socket.room
      if (!room) return
      if (data.type === 'start' && room.host === socket && !room.state) {
        const profiles = Array.from({ length: room.size }, (_, i) => botLoadouts[i % botLoadouts.length])
        for (const player of room.players.values()) profiles[player.id] = player.profile
        room.state = createArena(profiles)
        for (const [member, player] of room.players) send(member, { type: 'start', id: player.id, state: room.state })
      } else if (data.type === 'input' && room.state && room.state.winner === null) {
        const player = room.players.get(socket)
        if (!player) return
        player.updated = Date.now()
        player.input.x = clamp(data.x, -1, 1, 0)
        player.input.z = clamp(data.z, -1, 1, 0)
        player.input.guard = data.guard === true
        if (actions.has(data.action)) player.input.action = data.action
        if (data.tap === true) player.input.tap = true
      }
    }
  })
})
const heartbeat = setInterval(() => {
  for (const socket of sockets.clients) {
    if (!socket.alive) { socket.terminate(); continue }
    socket.alive = false
    socket.ping()
  }
}, 30000)
let frame = 0
const clock = setInterval(() => {
  frame++
  for (const room of rooms.values()) {
    if (!room.state || room.state.winner !== null) continue
    const inputs = new Map()
    for (const player of room.players.values()) {
      if (Date.now() - player.updated > 800) player.input = { ...blankInput }
      inputs.set(player.id, { ...player.input })
      player.input.action = undefined
      player.input.tap = false
    }
    stepArena(room.state, inputs, 1 / 30)
    if (frame % 2 === 0 || room.state.winner !== null) {
      const packet = JSON.stringify({ type: 'state', state: room.state })
      for (const socket of room.players.keys()) if (socket.readyState === WebSocket.OPEN && socket.bufferedAmount < 65536) socket.send(packet)
    }
  }
}, 1000 / 30)
server.on('close', () => { clearInterval(heartbeat); clearInterval(clock) })
server.listen(Number(process.env.PORT || 3000), '0.0.0.0', () => console.log('星铠纪元正在运行'))
