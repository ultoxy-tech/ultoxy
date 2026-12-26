import * as THREE from 'three'

const MODULE_PALETTES = [
  { c1: '#00c6ff', c2: '#7c3aed', c3: '#00ffc6', code: 'WEB // 01', metric: '99.4%' },
  { c1: '#7c3aed', c2: '#ec4899', c3: '#00ffc6', code: 'APPS // 02', metric: '60 FPS' },
  { c1: '#ec4899', c2: '#f59e0b', c3: '#006cff', code: 'ERP // 03', metric: '+300%' },
  { c1: '#f59e0b', c2: '#00c6ff', c3: '#7c3aed', code: 'GROWTH // 04', metric: '4.8x ROI' },
  { c1: '#10b981', c2: '#2563eb', c3: '#00ffc6', code: 'SEO // 05', metric: 'TOP 1%' },
]

const ACT_LABELS = ['STUDIO WORKSTATION', 'SYSTEM ARCHITECTURE', 'PRACTICE SHOWCASE']

const ABOUT_LAYERS = [
  '01 Modern Tech Architecture',
  '02 Clean UI & Design System',
  '03 Speed & Growth Telemetry',
  '04 Cloud & Reliable Delivery',
]

const SERVICE_TITLES = [
  'Web Apps & Portals',
  'Flutter iOS & Android',
  'Enterprise ERP Suite',
  'Digital Marketing ROI',
  'Technical SEO Engine',
]

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.lineTo(x + w - r, y)
  ctx.quadraticCurveTo(x + w, y, x + w, y + r)
  ctx.lineTo(x + w, y + h - r)
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
  ctx.lineTo(x + r, y + h)
  ctx.quadraticCurveTo(x, y + h, x, y + h - r)
  ctx.lineTo(x, y + r)
  ctx.quadraticCurveTo(x, y, x + r, y)
  ctx.closePath()
}

/**
 * Generates crisp procedural Three.js CanvasTextures for Laptop Retina Screen,
 * Smartphone OLED Display, and Backlit Chiclet Keyboard.
 */
export function createWorkstationTextures() {
  const laptopCanvas = document.createElement('canvas')
  laptopCanvas.width = 1024
  laptopCanvas.height = 640
  const lCtx = laptopCanvas.getContext('2d')

  const phoneCanvas = document.createElement('canvas')
  phoneCanvas.width = 512
  phoneCanvas.height = 1024
  const pCtx = phoneCanvas.getContext('2d')

  const kbCanvas = document.createElement('canvas')
  kbCanvas.width = 1024
  kbCanvas.height = 512
  const kCtx = kbCanvas.getContext('2d')

  const laptopTexture = new THREE.CanvasTexture(laptopCanvas)
  laptopTexture.colorSpace = THREE.SRGBColorSpace
  laptopTexture.anisotropy = 8

  const phoneTexture = new THREE.CanvasTexture(phoneCanvas)
  phoneTexture.colorSpace = THREE.SRGBColorSpace
  phoneTexture.anisotropy = 8

  const keyboardTexture = new THREE.CanvasTexture(kbCanvas)
  keyboardTexture.colorSpace = THREE.SRGBColorSpace
  keyboardTexture.anisotropy = 4

  const drawKeyboard = (isDark, accent) => {
    const w = kbCanvas.width
    const h = kbCanvas.height
    kCtx.clearRect(0, 0, w, h)

    // Keyboard well background
    kCtx.fillStyle = isDark ? '#0b1020' : '#d8dee9'
    drawRoundedRect(kCtx, 12, 12, w - 24, h - 24, 22)
    kCtx.fill()

    kCtx.strokeStyle = isDark ? 'rgba(148,163,184,0.22)' : 'rgba(100,116,139,0.25)'
    kCtx.lineWidth = 3
    kCtx.stroke()

    const rows = [14, 14, 13, 12, 8]
    const padX = 44
    const padY = 44
    const rowGap = 14
    const rowH = (h - padY * 2 - rowGap * (rows.length - 1)) / rows.length

    rows.forEach((cols, rIdx) => {
      const y = padY + rIdx * (rowH + rowGap)
      const colGap = 12
      const availW = w - padX * 2
      const baseKeyW = (availW - colGap * (cols - 1)) / cols

      for (let c = 0; c < cols; c++) {
        let keyW = baseKeyW
        let x = padX + c * (baseKeyW + colGap)

        if (rIdx === rows.length - 1 && c === 3) {
          // Spacebar look
          keyW = baseKeyW * 1.45
        } else if (rIdx === rows.length - 1 && c > 3) {
          x += baseKeyW * 0.45
        }

        kCtx.fillStyle = isDark ? '#151e34' : '#1e293b'
        drawRoundedRect(kCtx, x, y, Math.min(keyW, padX + availW - x), rowH, 10)
        kCtx.fill()

        // Subtle keycap RGB rim
        kCtx.strokeStyle =
          (c + rIdx) % 5 === 0
            ? accent
            : isDark
              ? 'rgba(56,189,248,0.26)'
              : 'rgba(148,163,184,0.28)'
        kCtx.lineWidth = 2
        kCtx.stroke()
      }
    })

    keyboardTexture.needsUpdate = true
  }

  const drawLaptopScreen = ({
    act = 0,
    capabilityIdx = 0,
    aboutIdx = 0,
    serviceIdx = 0,
    isDark = false,
    phase = 0,
  }) => {
    const w = laptopCanvas.width
    const h = laptopCanvas.height
    const activeIdx = act === 2 ? serviceIdx : act === 1 ? aboutIdx : capabilityIdx
    const pal = MODULE_PALETTES[activeIdx % MODULE_PALETTES.length]

    // Screen Base
    const bgGrad = lCtx.createLinearGradient(0, 0, w, h)
    bgGrad.addColorStop(0, isDark ? '#070b18' : '#f8fafc')
    bgGrad.addColorStop(1, isDark ? '#0f172a' : '#eef2ff')
    lCtx.fillStyle = bgGrad
    lCtx.fillRect(0, 0, w, h)

    // Subtle dot grid inside screen
    lCtx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(100, 116, 139, 0.12)'
    for (let gx = 32; gx < w; gx += 36) {
      for (let gy = 72; gy < h; gy += 36) {
        lCtx.fillRect(gx, gy, 2, 2)
      }
    }

    // Soft glowing corner gradient aura
    const aura = lCtx.createRadialGradient(w * 0.8, h * 0.25, 20, w * 0.8, h * 0.25, 360)
    aura.addColorStop(0, `${pal.c1}38`)
    aura.addColorStop(0.6, `${pal.c2}18`)
    aura.addColorStop(1, 'transparent')
    lCtx.fillStyle = aura
    lCtx.fillRect(0, 0, w, h)

    // Top Window Bar
    lCtx.fillStyle = isDark ? '#0b1122' : '#ffffff'
    lCtx.fillRect(0, 0, w, 58)
    lCtx.fillStyle = isDark ? 'rgba(148,163,184,0.18)' : '#e2e8f0'
    lCtx.fillRect(0, 58, w, 1.5)

    // Traffic Dots
    const dotColors = ['#ef4444', '#f59e0b', '#10b981']
    dotColors.forEach((col, idx) => {
      lCtx.fillStyle = col
      lCtx.beginPath()
      lCtx.arc(34 + idx * 24, 29, 7, 0, Math.PI * 2)
      lCtx.fill()
    })

    // Status Header Pill
    lCtx.fillStyle = isDark ? '#131d35' : '#f1f5f9'
    drawRoundedRect(lCtx, 130, 14, 340, 30, 15)
    lCtx.fill()
    lCtx.fillStyle = isDark ? '#e2e8f0' : '#0f172a'
    lCtx.font = 'bold 15px monospace'
    lCtx.fillText(`ULTOXY OS // ${ACT_LABELS[act] || ACT_LABELS[0]}`, 150, 34)

    // Right Pill Badge
    const pillGrad = lCtx.createLinearGradient(w - 200, 0, w - 30, 0)
    pillGrad.addColorStop(0, pal.c1)
    pillGrad.addColorStop(1, pal.c2)
    lCtx.fillStyle = pillGrad
    drawRoundedRect(lCtx, w - 210, 14, 178, 30, 15)
    lCtx.fill()
    lCtx.fillStyle = '#ffffff'
    lCtx.font = 'bold 15px monospace'
    lCtx.fillText(pal.code, w - 180, 34)

    // Main Content Area
    const cardBg = isDark ? 'rgba(19, 27, 49, 0.9)' : '#ffffff'
    const cardBorder = isDark ? 'rgba(148, 163, 184, 0.22)' : '#e2e8f0'
    const txtPrimary = isDark ? '#f8fafc' : '#0f172a'
    const txtMuted = isDark ? '#94a3b8' : '#64748b'

    // Left Hero Telemetry Card
    lCtx.fillStyle = cardBg
    drawRoundedRect(lCtx, 36, 86, 590, 290, 22)
    lCtx.fill()
    lCtx.strokeStyle = cardBorder
    lCtx.lineWidth = 2
    lCtx.stroke()

    lCtx.fillStyle = pal.c1
    lCtx.font = 'bold 16px monospace'
    const headingTag =
      act === 1
        ? ABOUT_LAYERS[aboutIdx % ABOUT_LAYERS.length]
        : act === 2
          ? SERVICE_TITLES[serviceIdx % SERVICE_TITLES.length]
          : ['Next-Gen Web Engineering', 'Flutter Mobile Systems', 'Enterprise ERP Core', 'ROI Growth Engine', 'Technical SEO Engine'][capabilityIdx % 5]
    lCtx.fillText(headingTag.toUpperCase(), 64, 128)

    lCtx.fillStyle = txtPrimary
    lCtx.font = '800 36px sans-serif'
    lCtx.fillText(
      act === 1
        ? 'Scalable Architecture'
        : act === 2
          ? 'Production Deliverable'
          : 'Live Telemetry Core',
      64,
      174
    )

    // Animated Histogram Bars inside Card
    const barCount = 9
    const barStartX = 64
    const barBaseY = 340
    for (let i = 0; i < barCount; i++) {
      const wave = 0.55 + 0.42 * Math.sin(phase * 1.8 + i * 0.7 + activeIdx)
      const bh = Math.round(45 + wave * 92)
      const bx = barStartX + i * 58
      const barG = lCtx.createLinearGradient(bx, barBaseY - bh, bx, barBaseY)
      barG.addColorStop(0, pal.c1)
      barG.addColorStop(1, pal.c2)
      lCtx.fillStyle = barG
      drawRoundedRect(lCtx, bx, barBaseY - bh, 38, bh, 10)
      lCtx.fill()
    }

    // Right KPI Metric Panel
    lCtx.fillStyle = cardBg
    drawRoundedRect(lCtx, 650, 86, 338, 290, 22)
    lCtx.fill()
    lCtx.strokeStyle = cardBorder
    lCtx.stroke()

    lCtx.fillStyle = txtMuted
    lCtx.font = 'bold 15px monospace'
    lCtx.fillText('VERIFIED OUTPUT METRIC', 682, 130)

    const kpiGrad = lCtx.createLinearGradient(680, 150, 940, 220)
    kpiGrad.addColorStop(0, pal.c1)
    kpiGrad.addColorStop(1, pal.c2)
    lCtx.fillStyle = kpiGrad
    lCtx.font = '900 58px sans-serif'
    lCtx.fillText(pal.metric, 682, 206)

    // Three Architecture Layers Preview Badges
    const stackItems = ['Frontend // React 19 UI', 'API Gateway // Django & Node', 'Database // Cloud SQL Sync']
    stackItems.forEach((lbl, sIdx) => {
      const sy = 236 + sIdx * 44
      lCtx.fillStyle = isDark ? '#0b1122' : '#f1f5f9'
      drawRoundedRect(lCtx, 680, sy, 278, 34, 10)
      lCtx.fill()
      lCtx.fillStyle = sIdx === 0 ? pal.c1 : sIdx === 1 ? pal.c2 : pal.c3
      lCtx.beginPath()
      lCtx.arc(700, sy + 17, 5, 0, Math.PI * 2)
      lCtx.fill()
      lCtx.fillStyle = txtPrimary
      lCtx.font = '600 14px monospace'
      lCtx.fillText(lbl, 716, sy + 22)
    })

    // Bottom Strip: Live Code Wave / Status Cards
    lCtx.fillStyle = cardBg
    drawRoundedRect(lCtx, 36, 398, 952, 210, 22)
    lCtx.fill()
    lCtx.strokeStyle = cardBorder
    lCtx.stroke()

    // Smooth Animated Sine Signal Wave
    lCtx.save()
    lCtx.beginPath()
    for (let x = 64; x <= 960; x += 8) {
      const nx = (x - 64) / 896
      const py =
        495 +
        Math.sin(nx * Math.PI * 4 + phase * 2.2) * 28 +
        Math.cos(nx * Math.PI * 2 - phase) * 14
      if (x === 64) lCtx.moveTo(x, py)
      else lCtx.lineTo(x, py)
    }
    const waveG = lCtx.createLinearGradient(64, 0, 960, 0)
    waveG.addColorStop(0, pal.c1)
    waveG.addColorStop(0.5, pal.c2)
    waveG.addColorStop(1, pal.c3)
    lCtx.strokeStyle = waveG
    lCtx.lineWidth = 5
    lCtx.stroke()
    lCtx.restore()

    lCtx.fillStyle = txtPrimary
    lCtx.font = 'bold 18px sans-serif'
    lCtx.fillText('17+ Production Client Deployments  •  Zero Latency Architecture', 64, 578)

    laptopTexture.needsUpdate = true
  }

  const drawPhoneScreen = ({
    act = 0,
    capabilityIdx = 0,
    serviceIdx = 0,
    isDark = false,
    phase = 0,
  }) => {
    const w = phoneCanvas.width
    const h = phoneCanvas.height
    const activeIdx = act === 2 ? serviceIdx : capabilityIdx
    const pal = MODULE_PALETTES[activeIdx % MODULE_PALETTES.length]

    pCtx.fillStyle = isDark ? '#070913' : '#f8fafc'
    pCtx.fillRect(0, 0, w, h)

    // Header Card Gradient
    const headerG = pCtx.createLinearGradient(24, 48, w - 24, 300)
    headerG.addColorStop(0, pal.c1)
    headerG.addColorStop(1, pal.c2)
    pCtx.fillStyle = headerG
    drawRoundedRect(pCtx, 28, 56, w - 56, 250, 32)
    pCtx.fill()

    pCtx.fillStyle = 'rgba(255,255,255,0.85)'
    pCtx.font = 'bold 18px monospace'
    pCtx.fillText('ULTOXY MOBILE', 56, 110)

    pCtx.fillStyle = '#ffffff'
    pCtx.font = '900 44px sans-serif'
    pCtx.fillText(pal.metric, 56, 178)

    pCtx.fillStyle = 'rgba(255,255,255,0.9)'
    pCtx.font = '600 22px sans-serif'
    pCtx.fillText('Flutter 60 FPS Sync', 56, 224)

    // Progress Meter Pill
    pCtx.fillStyle = 'rgba(255,255,255,0.22)'
    drawRoundedRect(pCtx, 56, 252, w - 112, 16, 8)
    pCtx.fill()
    pCtx.fillStyle = '#ffffff'
    const progW = (w - 112) * (0.7 + 0.25 * Math.sin(phase * 1.4))
    drawRoundedRect(pCtx, 56, 252, Math.max(80, progW), 16, 8)
    pCtx.fill()

    // Stack of Mobile App UI Cards
    const rows = [
      { title: 'Realtime DB', stat: '0.8ms Ping', dot: pal.c1 },
      { title: 'Biometric Auth', stat: 'AES-256 Lock', dot: pal.c2 },
      { title: 'Push Telemetry', stat: 'Active Nodes', dot: pal.c3 },
      { title: 'Cloud Build', stat: 'iOS + Android', dot: pal.c1 },
    ]

    const cardBg = isDark ? '#0f172a' : '#ffffff'
    const cardBdr = isDark ? 'rgba(148,163,184,0.22)' : '#e2e8f0'

    rows.forEach((row, idx) => {
      const ry = 336 + idx * 144
      pCtx.fillStyle = cardBg
      drawRoundedRect(pCtx, 28, ry, w - 56, 122, 24)
      pCtx.fill()
      pCtx.strokeStyle = cardBdr
      pCtx.lineWidth = 2
      pCtx.stroke()

      pCtx.fillStyle = row.dot
      drawRoundedRect(pCtx, 52, ry + 34, 54, 54, 16)
      pCtx.fill()

      pCtx.fillStyle = isDark ? '#f8fafc' : '#0f172a'
      pCtx.font = 'bold 24px sans-serif'
      pCtx.fillText(row.title, 126, ry + 56)

      pCtx.fillStyle = isDark ? '#94a3b8' : '#64748b'
      pCtx.font = '600 18px monospace'
      pCtx.fillText(row.stat, 126, ry + 88)
    })

    // Bottom Tab Bar
    pCtx.fillStyle = isDark ? '#131b31' : '#0f172a'
    drawRoundedRect(pCtx, 42, h - 98, w - 84, 68, 34)
    pCtx.fill()

    for (let t = 0; t < 4; t++) {
      pCtx.fillStyle = t === activeIdx % 4 ? pal.c1 : 'rgba(255,255,255,0.28)'
      pCtx.beginPath()
      pCtx.arc(108 + t * 98, h - 64, t === activeIdx % 4 ? 11 : 7, 0, Math.PI * 2)
      pCtx.fill()
    }

    phoneTexture.needsUpdate = true
  }

  return {
    laptopTexture,
    phoneTexture,
    keyboardTexture,
    drawKeyboard,
    drawLaptopScreen,
    drawPhoneScreen,
    dispose() {
      laptopTexture.dispose()
      phoneTexture.dispose()
      keyboardTexture.dispose()
    },
  }
}
