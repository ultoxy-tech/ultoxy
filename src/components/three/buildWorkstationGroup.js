import * as THREE from 'three'

function createRoundedRectShape(width, height, radius) {
  const s = new THREE.Shape()
  const x = -width / 2
  const y = -height / 2
  const r = Math.min(radius, width / 2, height / 2)

  s.moveTo(x + r, y)
  s.lineTo(x + width - r, y)
  s.quadraticCurveTo(x + width, y, x + width, y + r)
  s.lineTo(x + width, y + height - r)
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height)
  s.lineTo(x + r, y + height)
  s.quadraticCurveTo(x, y + height, x, y + height - r)
  s.lineTo(x, y + r)
  s.quadraticCurveTo(x, y, x + r, y)
  return s
}

/**
 * Builds the procedural 3D Laptop + Smartphone + Architectural Core assembly
 * with realistic anodized chassis bevels, dual-sided emblems/cameras,
 * hinged screen, gyroscopic orbital waveguide rings, and 3 exploded layer plates.
 */
export function buildWorkstationGroup({
  laptopTexture,
  phoneTexture,
  keyboardTexture,
}) {
  const geometries = []
  const materials = []
  const trackGeo = (g) => {
    geometries.push(g)
    return g
  }
  const trackMat = (m) => {
    materials.push(m)
    return m
  }

  const rootGroup = new THREE.Group()

  // ==================== SHARED MATERIALS ====================
  const chassisMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      metalness: 0.84,
      roughness: 0.24,
      clearcoat: 0.38,
      clearcoatRoughness: 0.2,
    })
  )

  const darkTrimMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.45,
      roughness: 0.35,
    })
  )

  const phoneRailMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.9,
      roughness: 0.16,
      clearcoat: 0.4,
    })
  )

  const laptopScreenMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: laptopTexture,
      toneMapped: false,
    })
  )

  const phoneScreenMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: phoneTexture,
      toneMapped: false,
    })
  )

  const keyboardMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: keyboardTexture,
      roughness: 0.55,
      metalness: 0.2,
    })
  )

  const emblemMat = trackMat(
    new THREE.MeshBasicMaterial({
      color: 0x00ffc6,
      toneMapped: false,
    })
  )

  // ==================== 1. STUDIO ULTRABOOK / LAPTOP ====================
  const laptopGroup = new THREE.Group()
  rootGroup.add(laptopGroup)

  // Bottom Chassis (rotated flat into XZ plane)
  const baseShape = createRoundedRectShape(2.58, 1.72, 0.11)
  const baseGeo = trackGeo(
    new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 4,
    })
  )
  baseGeo.rotateX(Math.PI / 2)
  const baseMesh = new THREE.Mesh(baseGeo, chassisMat)
  baseMesh.position.y = 0
  laptopGroup.add(baseMesh)

  // Front Accent Rim Light Strip on Base
  const accentStripGeo = trackGeo(new THREE.BoxGeometry(1.1, 0.012, 0.014))
  const accentStripMat = trackMat(
    new THREE.MeshBasicMaterial({ color: 0x006cff, toneMapped: false })
  )
  const accentStrip = new THREE.Mesh(accentStripGeo, accentStripMat)
  accentStrip.position.set(0, -0.025, 0.875)
  laptopGroup.add(accentStrip)

  // Keyboard Grid Deck
  const kbGeo = trackGeo(new THREE.PlaneGeometry(2.18, 0.88))
  kbGeo.rotateX(-Math.PI / 2)
  const kbMesh = new THREE.Mesh(kbGeo, keyboardMat)
  kbMesh.position.set(0, 0.021, -0.14)
  laptopGroup.add(kbMesh)

  // Precision Trackpad Inset
  const tpShape = createRoundedRectShape(0.86, 0.48, 0.045)
  const tpGeo = trackGeo(new THREE.ShapeGeometry(tpShape))
  tpGeo.rotateX(-Math.PI / 2)
  const tpMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      metalness: 0.55,
      roughness: 0.22,
      clearcoat: 0.6,
    })
  )
  const tpMesh = new THREE.Mesh(tpGeo, tpMat)
  tpMesh.position.set(0, 0.021, 0.56)
  laptopGroup.add(tpMesh)

  // Hinge Cylinder
  const hingeGeo = trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 1.86, 20))
  hingeGeo.rotateZ(Math.PI / 2)
  const hingeMesh = new THREE.Mesh(hingeGeo, darkTrimMat)
  hingeMesh.position.set(0, 0.025, -0.85)
  laptopGroup.add(hingeMesh)

  // Articulated Display Lid Pivot
  const lidPivot = new THREE.Group()
  lidPivot.position.set(0, 0.025, -0.86)
  lidPivot.rotation.x = -0.32 // tilted gently backward from vertical (open ~108 deg)
  laptopGroup.add(lidPivot)

  const lidW = 2.58
  const lidH = 1.66
  const lidShape = createRoundedRectShape(lidW, lidH, 0.1)
  const lidGeo = trackGeo(
    new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4,
    })
  )
  const lidMesh = new THREE.Mesh(lidGeo, chassisMat)
  lidMesh.position.set(0, lidH / 2 + 0.02, -0.016)
  lidPivot.add(lidMesh)

  // Obsidian Glass Bezel Frame (front face of lid)
  const bezelShape = createRoundedRectShape(2.48, 1.56, 0.07)
  const bezelGeo = trackGeo(new THREE.ShapeGeometry(bezelShape))
  const bezelMesh = new THREE.Mesh(bezelGeo, darkTrimMat)
  bezelMesh.position.set(0, lidH / 2 + 0.02, 0.029)
  lidPivot.add(bezelMesh)

  // Retina CanvasTexture Screen
  const screenGeo = trackGeo(new THREE.PlaneGeometry(2.38, 1.46))
  const screenMesh = new THREE.Mesh(screenGeo, laptopScreenMat)
  screenMesh.position.set(0, lidH / 2 + 0.02, 0.032)
  lidPivot.add(screenMesh)

  // Luminous Ultoxy Hex Crest on Back of Lid (visible during 360 scroll rotation!)
  const emblemGroup = new THREE.Group()
  emblemGroup.position.set(0, lidH / 2 + 0.04, -0.032)
  emblemGroup.rotation.y = Math.PI
  const hexGeo = trackGeo(new THREE.RingGeometry(0.16, 0.22, 6))
  const hexMesh = new THREE.Mesh(hexGeo, emblemMat)
  const coreDotGeo = trackGeo(new THREE.CircleGeometry(0.07, 6))
  const coreDotMesh = new THREE.Mesh(coreDotGeo, emblemMat)
  emblemGroup.add(hexMesh, coreDotMesh)
  lidPivot.add(emblemGroup)

  // ==================== 2. FLAGSHIP TITANIUM SMARTPHONE ====================
  const phoneGroup = new THREE.Group()
  rootGroup.add(phoneGroup)

  const phW = 0.68
  const phH = 1.38
  const phShape = createRoundedRectShape(phW, phH, 0.085)
  const phGeo = trackGeo(
    new THREE.ExtrudeGeometry(phShape, {
      depth: 0.044,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 5,
    })
  )
  const phBody = new THREE.Mesh(phGeo, phoneRailMat)
  phBody.position.z = -0.022
  phoneGroup.add(phBody)

  // Front Black OLED Glass
  const phGlassShape = createRoundedRectShape(0.62, 1.31, 0.068)
  const phGlassGeo = trackGeo(new THREE.ShapeGeometry(phGlassShape))
  const phGlass = new THREE.Mesh(phGlassGeo, darkTrimMat)
  phGlass.position.z = 0.037
  phoneGroup.add(phGlass)

  // Front Live OLED Screen
  const phScrGeo = trackGeo(new THREE.PlaneGeometry(0.58, 1.24))
  const phScr = new THREE.Mesh(phScrGeo, phoneScreenMat)
  phScr.position.z = 0.039
  phoneGroup.add(phScr)

  // Dynamic Island Pill on Top of Phone Screen
  const islandShape = createRoundedRectShape(0.14, 0.032, 0.016)
  const islandGeo = trackGeo(new THREE.ShapeGeometry(islandShape))
  const islandMesh = new THREE.Mesh(islandGeo, darkTrimMat)
  islandMesh.position.set(0, 0.56, 0.041)
  phoneGroup.add(islandMesh)

  // Rear Camera Island (visible during 3D spin!)
  const camPlateShape = createRoundedRectShape(0.24, 0.28, 0.04)
  const camPlateGeo = trackGeo(
    new THREE.ExtrudeGeometry(camPlateShape, {
      depth: 0.016,
      bevelEnabled: true,
      bevelThickness: 0.004,
      bevelSize: 0.004,
      bevelSegments: 2,
    })
  )
  const camPlate = new THREE.Mesh(camPlateGeo, darkTrimMat)
  camPlate.position.set(0.14, 0.44, -0.045)
  phoneGroup.add(camPlate)

  const lensRingGeo = trackGeo(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 18))
  lensRingGeo.rotateX(Math.PI / 2)
  const lensOffsets = [
    [0.09, 0.5, -0.05],
    [0.09, 0.38, -0.05],
    [0.2, 0.44, -0.05],
  ]
  lensOffsets.forEach(([lx, ly, lz]) => {
    const lens = new THREE.Mesh(lensRingGeo, chassisMat)
    lens.position.set(lx, ly, lz)
    phoneGroup.add(lens)
  })

  // ==================== 3. ARCHITECTURAL SYSTEM STACK & ORBITAL RINGS ====================
  const coreGroup = new THREE.Group()
  rootGroup.add(coreGroup)

  // 2 Crisp Orbital Waveguide Rings (Ring 0 halos cleanly behind display; Ring 1 floats below deck)
  const ringSpecs = [
    { radius: 2.38, tube: 0.015, color: 0x006cff, tiltX: 0.14, tiltZ: 0.22, posY: 0.36, posZ: -1.65 },
    { radius: 1.92, tube: 0.014, color: 0x00ffc6, tiltX: Math.PI / 2 - 0.08, tiltZ: 0, posY: -0.78, posZ: 0.05 },
  ]

  const rings = ringSpecs.map((spec) => {
    const geo = trackGeo(new THREE.TorusGeometry(spec.radius, spec.tube, 14, 96))
    const mat = trackMat(
      new THREE.MeshBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0.62,
        toneMapped: false,
      })
    )
    const mesh = new THREE.Mesh(geo, mat)
    mesh.position.set(0, spec.posY, spec.posZ)
    mesh.rotation.set(spec.tiltX, 0, spec.tiltZ)
    coreGroup.add(mesh)
    return mesh
  })

  // 3 Exploding System Layer Plates (UI -> API Core -> Cloud DB)
  const layerColors = [0x00ffc6, 0x006cff, 0x8b5cf6]
  const layerPlates = layerColors.map((col, idx) => {
    const plateGroup = new THREE.Group()
    const plateShape = createRoundedRectShape(1.18 - idx * 0.08, 0.78 - idx * 0.05, 0.08)
    const plateGeo = trackGeo(
      new THREE.ExtrudeGeometry(plateShape, {
        depth: 0.024,
        bevelEnabled: true,
        bevelThickness: 0.008,
        bevelSize: 0.008,
        bevelSegments: 2,
      })
    )
    plateGeo.rotateX(Math.PI / 2)

    const plateMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: col,
        transparent: true,
        opacity: 0.24,
        roughness: 0.15,
        metalness: 0.2,
        clearcoat: 0.8,
      })
    )

    const edgesGeo = trackGeo(new THREE.EdgesGeometry(plateGeo))
    const edgesMat = trackMat(
      new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.85,
      })
    )

    const mesh = new THREE.Mesh(plateGeo, plateMat)
    const edges = new THREE.LineSegments(edgesGeo, edgesMat)
    plateGroup.add(mesh, edges)
    coreGroup.add(plateGroup)
    return { group: plateGroup, mat: plateMat, edgeMat: edgesMat }
  })

  // 6 Orbiting Polyhedral Satellite Beacons
  const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.068, 0))
  const nodePalette = [0x00ffc6, 0x006cff, 0xff6ec7, 0x8b5cf6, 0x00ffc6, 0x38bdf8]
  const nodes = nodePalette.map((col, idx) => {
    const mat = trackMat(
      new THREE.MeshBasicMaterial({
        color: col,
        toneMapped: false,
      })
    )
    const mesh = new THREE.Mesh(nodeGeo, mat)
    coreGroup.add(mesh)
    return {
      mesh,
      radius: 1.75 + (idx % 2) * 0.35,
      speed: 0.45 + idx * 0.08,
      phase: (idx / nodePalette.length) * Math.PI * 2,
      tilt: idx % 2 === 0 ? 0.55 : -0.45,
    }
  })

  return {
    rootGroup,
    laptopGroup,
    lidPivot,
    phoneGroup,
    coreGroup,
    rings,
    layerPlates,
    nodes,
    materials: {
      chassisMat,
      darkTrimMat,
      phoneRailMat,
      tpMat,
      emblemMat,
      accentStripMat,
    },
    dispose() {
      geometries.forEach((g) => g.dispose())
      materials.forEach((m) => m.dispose())
    },
  }
}
