import * as T from 'three'
import { buildingSites, type ArenaState, type Fighter } from './arenaEngine'
import { artwork } from './assets'

const palette: Record<string, [number, number, number]> = {
  crimson: [0xbb304d, 0xd3e4ff, 0x5de4ff], violet: [0x442568, 0x948fca, 0xc47bff], gold: [0xc38634, 0xffebbb, 0xffcb57],
  teal: [0x227b92, 0xc7eded, 0x51fff0], ember: [0x701026, 0x8e2d24, 0xff551e], void: [0x371d58, 0x4b304e, 0xff69ef],
}
const environments = [
  { sky: 0x131e32, ground: 0x293044, lines: 0x4383a8, buildings: 0x33435f, lamp: 0x3d8bff },
  { sky: 0x301a23, ground: 0x37232d, lines: 0xc34339, buildings: 0x53303a, lamp: 0xff6f3a },
  { sky: 0x173451, ground: 0x274560, lines: 0x6bd3e3, buildings: 0x36516c, lamp: 0x83f9ff },
  { sky: 0x282141, ground: 0x352c51, lines: 0x9d75ec, buildings: 0x4c4070, lamp: 0xc4aaff },
]
const shape = new T.SphereGeometry(1, 12, 8)
const box = new T.BoxGeometry(1, 1, 1)
const diamond = new T.OctahedronGeometry(1, 0)
const beamGeometry = new T.CylinderGeometry(1, 1, 1, 12, 1, true)
const plateOutline = new T.Shape()
plateOutline.moveTo(-.62, .84)
plateOutline.lineTo(.62, .84)
plateOutline.lineTo(1, .35)
plateOutline.lineTo(.77, -.52)
plateOutline.lineTo(0, -1)
plateOutline.lineTo(-.77, -.52)
plateOutline.lineTo(-1, .35)
plateOutline.closePath()
const plate = new T.ExtrudeGeometry(plateOutline, { depth: .38, bevelThickness: .10, bevelSize: .10, bevelSegments: 1 })
const up = new T.Vector3(0, 1, 0)
const giantScale = 1.55
const backdrops = ['metro', 'molten', 'frozen', 'citadel']
const tone = (value: number, metalness = .62, roughness = .37) => new T.MeshStandardMaterial({ color: value, metalness, roughness })
const lightMaterial = (value: number) => new T.MeshBasicMaterial({ color: value })
function piece(parent: T.Group | T.Scene, geometry: T.BufferGeometry, material: T.Material, size: number[], at: number[]) {
  const mesh = new T.Mesh(geometry, material)
  mesh.scale.set(size[0], size[1], size[2])
  mesh.position.set(at[0], at[1], at[2])
  parent.add(mesh)
  return mesh
}
function buildFighter(fighter: Fighter) {
  const [primary, armor, glow] = palette[fighter.art] ?? palette.crimson
  const shell = tone(primary)
  const plating = tone(armor, .8, .29)
  const joints = tone(0x151829, .24, .68)
  const light = lightMaterial(glow)
  const root = new T.Group()
  const body = new T.Group()
  const precursor = new T.Group()
  const mechanical = fighter.art === 'violet'
  const originMaterial = tone(mechanical ? 0x4f5072 : 0x253957, .24, .55)
  const helmetMaterial = tone(mechanical ? 0x717580 : 0x97b6d5, .3, .4)
  piece(precursor, shape, originMaterial, [.24, .37, .16], [0, 1.07, 0])
  piece(precursor, shape, helmetMaterial, [.15, .185, .14], [0, 1.57, 0])
  piece(precursor, box, light, [.18, .025, .035], [0, 1.57, .13])
  for (const side of [-1, 1]) {
    const arm = piece(precursor, shape, originMaterial, [.083, .29, .085], [side * .265, 1.04, .02])
    arm.rotation.z = side * .15
    piece(precursor, shape, originMaterial, [.108, .38, .108], [side * .112, .41, .025])
  }
  const head = new T.Group()
  const shoulders = [new T.Group(), new T.Group()]
  const hips = [new T.Group(), new T.Group()]
  root.add(body, precursor)
  body.add(head, ...shoulders, ...hips)
  piece(body, shape, joints, [.40, .43, .27], [0, 1.26, 0])
  piece(body, shape, shell, [.53, .47, .30], [0, 1.66, 0])
  piece(body, plate, plating, [.47, .33, .32], [0, 1.69, .178])
  piece(body, plate, shell, [.325, .273, .15], [0, 1.51, .257])
  piece(body, plate, plating, [.30, .115, .263], [0, 1.17, .117])
  piece(body, diamond, light, [.145, .145, .05], [0, 1.72, .395])
  for (const side of [-1, 1]) {
    const trim = piece(body, box, shell, [.24, .045, .045], [side * .235, 1.68, .342])
    trim.rotation.z = side * .52
    for (let i = 0; i < 3; i++) {
      const vent = piece(body, box, joints, [.10, .019, .024], [side * (.31 - i * .033), 1.59 - i * .073, .320])
      vent.rotation.z = side * -.47
    }
  }
  head.position.y = 2.18
  piece(head, shape, plating, [.295, .34, .263], [0, 0, 0])
  piece(head, diamond, shell, [.10, .40, .24], [0, .13, -.02])
  piece(head, shape, joints, [.268, .115, .225], [0, .015, .091])
  piece(head, diamond, plating, [.19, .16, .125], [0, -.13, .15])
  shoulders.forEach((arm, index) => {
    const side = index * 2 - 1
    arm.position.set(side * .49, 1.78, 0)
    arm.rotation.z = side * .17
    piece(arm, shape, joints, [.17, .46, .17], [0, -.32, 0])
    piece(arm, shape, shell, [.25, .23, .25], [0, -.04, 0])
    const pauldron = piece(arm, plate, plating, [.208, .23, .32], [side * .04, .008, .115])
    pauldron.rotation.z = side * .40
    const fin = piece(arm, diamond, shell, [.16, .315, .14], [side * .156, .08, -.062])
    fin.rotation.z = -side * .74
    piece(arm, shape, plating, [.15, .29, .16], [0, -.51, .03])
    piece(arm, plate, shell, [.133, .192, .12], [0, -.50, .146])
    piece(arm, box, light, [.069, .027, .035], [0, -.52, .205])
    piece(arm, shape, shell, [.15, .13, .17], [0, -.73, .04])
    const eye = piece(head, shape, light, [.103, .041, .044], [side * .122, .04, .249])
    eye.rotation.z = side * .24
    const horn = piece(head, diamond, shell, [.095, .21, .12], [side * .245, .15, -.03])
    horn.rotation.z = -side * .26
    const leg = hips[index]
    leg.position.set(side * .21, 1.14, 0)
    piece(leg, shape, shell, [.20, .37, .21], [0, -.24, 0])
    piece(leg, plate, plating, [.163, .179, .22], [0, -.48, .116])
    piece(leg, plate, shell, [.145, .225, .24], [0, -.79, .111])
    piece(leg, box, light, [.042, .11, .025], [0, -.75, .218])
    piece(leg, shape, plating, [.15, .29, .163], [0, -.74, .015])
    piece(leg, shape, shell, [.19, .105, .28], [0, -1.05, .10])
  })
  const ring = new T.Mesh(new T.RingGeometry(.93, 1.02, 48),
    new T.MeshBasicMaterial({ color: fighter.team === 0 ? 0x44afff : 0xff586b, transparent: true, opacity: .72, side: T.DoubleSide }))
  ring.rotation.x = -Math.PI / 2
  const shield = piece(root, shape, new T.MeshBasicMaterial({ color: glow, transparent: true, opacity: .18, wireframe: true }), [.86, 1.38, .84], [0, 1.25, 0])
  const beam = new T.Group()
  const beamShell = new T.MeshBasicMaterial({ color: glow, transparent: true, opacity: .38, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })
  piece(beam, beamGeometry, beamShell, [.29, 1, .29], [0, 0, 0])
  piece(beam, beamGeometry, lightMaterial(0xe8fdff), [.11, 1, .11], [0, 0, 0])
  const flare = piece(root, new T.RingGeometry(.3, .35, 42), new T.MeshBasicMaterial({ color: glow, side: T.DoubleSide, transparent: true, opacity: .8 }), [1, 1, 1], [0, 1.4, 0])
  flare.rotation.x = Math.PI / 2
  if (fighter.art === 'ember' || fighter.art === 'void') body.scale.x = 1.16
  return { root, body, precursor, mechanical, head, shoulders, hips, ring, shield, beam, flare, glow }
}
type Rig = ReturnType<typeof buildFighter>
function pose(rig: Rig, fighter: Fighter, time: number, countdown: number) {
  rig.root.position.set(fighter.x, fighter.y, fighter.z)
  rig.ring.position.set(fighter.x, .04, fighter.z)
  rig.root.rotation.y = Math.abs(fighter.angle) > .55 && Math.abs(fighter.angle) < 2.6 ? fighter.angle - Math.sign(fighter.angle) * .33 : fighter.angle
  rig.body.rotation.z = fighter.hpNow <= 0 ? -1.5 : fighter.hit > 0 ? -.21 * (fighter.hit / .30) : 0
  rig.body.rotation.x = fighter.pose === 'dash' ? .30 : 0
  rig.body.position.y = fighter.hpNow <= 0 ? -.65 : Math.sin(time * 3.1 + fighter.id) * .027
  rig.body.visible = countdown <= 0
  rig.precursor.visible = countdown > 0
  rig.precursor.rotation.y = rig.mechanical ? Math.sin(time * .65) * .13 : 0
  rig.body.scale.set(giantScale * (fighter.art === 'ember' || fighter.art === 'void' ? 1.16 : 1), giantScale, giantScale)
  rig.shield.scale.set(.86 * giantScale, 1.38 * giantScale, .84 * giantScale)
  rig.shield.position.y = 1.25 * giantScale
  rig.head.rotation.y = Math.sin(time * 1.8 + fighter.id) * .035
  rig.shield.visible = fighter.guarding && fighter.hpNow > 0
  rig.ring.visible = fighter.hpNow > 0
  const transforming = countdown === 0 && time < 3.8
  rig.flare.visible = transforming || countdown > 0 || fighter.pose === 'repair'
  rig.flare.scale.setScalar(transforming ? 1 + 7 * Math.max(0, time - 3) : fighter.pose === 'repair' ? 1.8 + .73 * (1 - fighter.cooldown) : 1 + (3 - countdown) * .63)
  rig.flare.position.y = transforming ? Math.max(.05, 4.2 - (time - 3) * 5) : fighter.pose === 'repair' ? (1 - fighter.cooldown) * 2.5 : .10
  const walk = fighter.motion > .05 ? Math.sin(time * 14 + fighter.id) * .51 : 0
  rig.shoulders[0].rotation.x = -.21 + walk * .6
  rig.shoulders[1].rotation.x = -.27 - walk * .6
  rig.hips[0].rotation.x = -walk
  rig.hips[1].rotation.x = walk
  if (fighter.pose === 'punch') rig.shoulders[fighter.combo % 2].rotation.x = -1.5 - Math.sin(Math.max(0, fighter.cooldown) * 9) * .55
  if (fighter.pose === 'kick') rig.hips[1].rotation.x = -1.1 - Math.sin(Math.max(0, fighter.cooldown) * 6) * .52
  if (fighter.y > .01) { rig.hips[0].rotation.x = -.44; rig.hips[1].rotation.x = .24 }
  if (fighter.guarding || fighter.beamTime > 0) {
    rig.shoulders[0].rotation.x = -1.19
    rig.shoulders[1].rotation.x = -1.45
  }
}
function building(parent: T.Scene, x: number, z: number, height: number, width: number, base: T.Material, window: T.Material, rubble: T.Material) {
  const group = new T.Group()
  group.position.set(x, 0, z)
  parent.add(group)
  piece(group, box, base, [width, height, width], [0, height / 2, 0])
  piece(group, box, rubble, [width * 1.04, .12, width * 1.04], [0, height, 0])
  for (let y = .9; y < height - .4; y += .68) {
    piece(group, box, window, [width * .72, .066, .045], [0, y, width / 2 + .018])
    piece(group, box, window, [.046, .066, width * .71], [width / 2 + .018, y, 0])
  }
  return group
}
export function mountArena(host: HTMLElement, initial: ArenaState, world: number, onFallback: () => void) {
  let renderer: T.WebGLRenderer
  try {
    renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
  } catch {
    onFallback()
    return null
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
  host.append(renderer.domElement)
  const visuals = environments[world] ?? environments[0]
  const scene = new T.Scene()
  scene.background = new T.Color(visuals.sky)
  scene.fog = new T.FogExp2(visuals.sky, .017)
  let backdrop: T.Texture | undefined
  let disposed = false
  new T.TextureLoader().load(artwork(backdrops[world]), texture => {
    if (disposed) { texture.dispose(); return }
    texture.colorSpace = T.SRGBColorSpace
    backdrop = texture
    scene.background = texture
    scene.backgroundIntensity = .64
  })
  const camera = new T.PerspectiveCamera(44, 1, .1, 115)
  const ambient = new T.HemisphereLight(0xb9d5ff, 0x5a4055, 2.9)
  const key = new T.DirectionalLight(0xddeaff, 4.1)
  key.position.set(-4, 8, 11)
  scene.add(ambient, key)
  const rim = new T.PointLight(visuals.lamp, 75, 46)
  rim.position.set(4, 7, -10)
  scene.add(rim)
  const floorMaterial = tone(visuals.ground, .24, .79)
  const surface = document.createElement('canvas')
  surface.width = surface.height = 256
  const paint = surface.getContext('2d')
  if (paint) {
    paint.fillStyle = '#a5a4a7'
    paint.fillRect(0, 0, 256, 256)
    for (let i = 0; i < 2400; i++) {
      paint.fillStyle = i % 3 ? '#63646a55' : '#eff5f566'
      paint.fillRect((i * 97.77 + i * i * .234) % 256, (i * 91.51 + i * i * .101) % 256, 1 + i % 4, 1 + i % 3)
    }
    paint.strokeStyle = '#61606b88'
    paint.lineWidth = 1
    paint.beginPath()
    paint.moveTo(0, 90)
    paint.lineTo(54, 108)
    paint.lineTo(112, 106)
    paint.lineTo(136, 139)
    paint.lineTo(168, 145)
    paint.lineTo(256, 90)
    paint.stroke()
    const asphalt = new T.CanvasTexture(surface)
    asphalt.wrapS = asphalt.wrapT = T.RepeatWrapping
    asphalt.repeat.set(17, 13)
    asphalt.colorSpace = T.SRGBColorSpace
    floorMaterial.map = asphalt
  }
  const floor = piece(scene, box, floorMaterial, [94, .38, 84], [0, -.20, 0])
  floor.receiveShadow = true
  const grid = new T.GridHelper(65, 65, visuals.lines, visuals.lines)
  ;(grid.material as T.Material).transparent = true
  ;(grid.material as T.Material).opacity = .18
  grid.position.y = .022
  scene.add(grid)
  const court = new T.Mesh(new T.PlaneGeometry(28, 15), new T.MeshBasicMaterial({ color: visuals.ground, transparent: true, opacity: .55 }))
  court.rotation.x = -Math.PI / 2
  court.position.y = .019
  scene.add(court)
  const border = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(28, .02, 15)), new T.LineBasicMaterial({ color: visuals.lines, transparent: true, opacity: .74 }))
  border.position.y = .067
  scene.add(border)
  for (let x = -12; x <= 12; x += 2) piece(scene, box, lightMaterial(visuals.lines), [.8, .026, .042], [x, .027, 0])
  const base = tone(visuals.buildings, .31, .69)
  const windowLight = new T.MeshBasicMaterial({ color: visuals.lamp, transparent: true, opacity: .30 })
  const dark = tone(visuals.sky, .42, .79)
  const ruins = buildingSites.map(([x, z], i) => building(scene, x, z, 2.7 + (i % 3) * .74, 1.25 + i % 2 * .45, base, windowLight, dark))
  const skyline: number[][] = []
  const windows: number[][] = []
  for (let i = 0; i < 30; i++) {
    const x = -34 + i % 15 * 4.9
    const z = -12.7 - (i > 14 ? 6.5 : 0) - (i % 4) * .7
    const height = (3.2 + (i * 5.53 % 7.4)) * (Math.abs(x) < 10 ? .38 : .84)
    const width = 1.1 + (i * .71 % 1.5)
    skyline.push([x, height / 2, z, width, height, width])
    skyline.push([x, height + .2, z, width * .74, .55, width * .71])
    for (let y = .8; y < height - .3; y += .62) {
      for (let offset = -.34; offset < .4; offset += .32) {
        if ((i + Math.floor(y * 4 + offset * 4)) % 6 === 0) continue
        windows.push([x + width * offset, y, z + width / 2 + .019, width * .17, .1, .04])
        windows.push([x + width / 2 + .019, y, z + width * offset, .04, .1, width * .17])
      }
    }
  }
  const transform = new T.Object3D()
  for (const [items, material] of [[skyline, base], [windows, windowLight]] as const) {
    const mesh = new T.InstancedMesh(box, material, items.length)
    items.forEach(([x, y, z, sx, sy, sz], i) => {
      transform.position.set(x, y, z)
      transform.scale.set(sx, sy, sz)
      transform.updateMatrix()
      mesh.setMatrixAt(i, transform.matrix)
    })
    scene.add(mesh)
  }
  for (let i = 0; i < 37; i++) {
    const x = (i * 5.37 % 41) - 20
    const z = (i % 2 ? 1 : -1) * (8.2 + i * .7 % 5)
    const rubble = piece(scene, diamond, dark, [.22 + i % 3 * .12, .17 + i % 5 * .07, .29], [x, .12, z])
    rubble.rotation.y = i * .86
  }
  const rigs = initial.fighters.map(fighter => buildFighter(fighter))
  for (const rig of rigs) scene.add(rig.root, rig.ring, rig.beam)
  const mistDots = new Float32Array(82 * 3)
  for (let i = 0; i < 82; i++) {
    mistDots[i * 3] = (i * 7.164 % 67) - 33.5
    mistDots[i * 3 + 1] = .8 + i * 1.35 % 10
    mistDots[i * 3 + 2] = 5 - (i * .76 % 29)
  }
  const mistGeometry = new T.BufferGeometry()
  mistGeometry.setAttribute('position', new T.BufferAttribute(mistDots, 3))
  const mistMaterial = new T.PointsMaterial({ size: .073, color: visuals.lamp, transparent: true, opacity: .57, depthWrite: false })
  const atmosphere = new T.Points(mistGeometry, mistMaterial)
  scene.add(atmosphere)
  const particles = new T.Group()
  scene.add(particles)
  const sparkMaterials = [lightMaterial(0xffd469), lightMaterial(0x66ceff), lightMaterial(0x7dffc3)]
  const sparks = Array.from({ length: 48 }, (_, i) => ({
    mesh: piece(particles, diamond, sparkMaterials[i % 2], [1, 1, 1], [0, 0, 0]),
    until: 0, vx: 0, vy: 0, vz: 0,
  }))
  let newestEvent = -1
  let width = 0
  let height = 0
  const from = new T.Vector3()
  const to = new T.Vector3()
  const direction = new T.Vector3()
  let lastTime = 0
  function render(state: ArenaState, time: number) {
    if (width !== host.clientWidth || height !== host.clientHeight) {
      width = host.clientWidth || 1
      height = host.clientHeight || 1
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }
    const dt = Math.min(.05, Math.max(0, time - lastTime))
    lastTime = time
    const cameraDistance = Math.max(24, 30 / camera.aspect)
    camera.position.set(0, cameraDistance * .39, cameraDistance)
    atmosphere.position.set(Math.sin(time * .13) * 1.1, Math.sin(time * .45) * .4, 0)
    camera.lookAt(0, .88, -.35)
    for (const [i, fighter] of state.fighters.entries()) {
      const rig = rigs[i]
      pose(rig, fighter, state.clock, state.countdown)
      const target = state.fighters.filter(other => other.team !== fighter.team && other.hpNow > 0).sort((a, b) =>
        Math.hypot(a.x - fighter.x, a.z - fighter.z) - Math.hypot(b.x - fighter.x, b.z - fighter.z))[0]
      const tied = state.clash && (state.clash.left === fighter.id || state.clash.right === fighter.id)
      rig.beam.visible = (fighter.beamTime > 0 || !!tied) && !!target
      if (rig.beam.visible && target) {
        from.set(fighter.x, 1.68 * giantScale + fighter.y, fighter.z)
        to.set(target.x, 1.61 * giantScale + target.y, target.z)
        if (tied) to.lerp(from, .50)
        direction.subVectors(to, from)
        rig.beam.position.copy(from).addScaledVector(direction, .5)
        rig.beam.scale.set(1, direction.length(), 1)
        rig.beam.quaternion.setFromUnitVectors(up, direction.normalize())
      }
    }
    for (const [index, building] of ruins.entries()) {
      const scale = state.buildings[index] ? .62 + state.buildings[index] * .0038 : .10
      building.scale.y = T.MathUtils.lerp(building.scale.y, scale, .12)
    }
    for (const event of state.events) {
      if (event.nonce <= newestEvent) continue
      newestEvent = event.nonce
      const free = sparks.filter(spark => spark.until <= time)
      const count = event.type === 'transform' ? 20 : 10
      for (let i = 0; i < Math.min(count, free.length); i++) {
        const spark = free[i]
        spark.mesh.material = sparkMaterials[event.type === 'repair' ? 2 : i % 2]
        const angle = i * 2.4
        spark.until = time + .28 + i % 4 * .084
        spark.mesh.position.set(event.x, 1.3, event.z)
        spark.vx = Math.cos(angle) * (2 + i % 3)
        spark.vy = 2.1 + i % 5
        spark.vz = Math.sin(angle) * (2 + i % 4)
      }
    }
    for (const spark of sparks) {
      spark.mesh.visible = spark.until > time
      if (!spark.mesh.visible) continue
      spark.mesh.position.x += spark.vx * dt
      spark.mesh.position.y += spark.vy * dt
      spark.mesh.position.z += spark.vz * dt
      spark.vy -= dt * 12
      spark.mesh.scale.setScalar(Math.min(.15, (spark.until - time) * .34))
    }
    renderer.render(scene, camera)
  }
  return { render, dispose: () => {
    disposed = true
    backdrop?.dispose()
    floorMaterial.map?.dispose()
    const materials = new Set<T.Material>()
    const geometries = new Set<T.BufferGeometry>()
    scene.traverse(object => {
      if (object instanceof T.Mesh || object instanceof T.Line || object instanceof T.Points) {
        for (const material of Array.isArray(object.material) ? object.material : [object.material]) materials.add(material)
        geometries.add(object.geometry)
      }
    })
    for (const material of new Set([...materials, ...sparkMaterials])) material.dispose()
    for (const geometry of geometries) if (geometry !== shape && geometry !== box && geometry !== diamond && geometry !== beamGeometry && geometry !== plate) geometry.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  } }
}
