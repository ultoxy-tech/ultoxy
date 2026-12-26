import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useTheme } from '../context/ThemeContext'
import { createWorkstationTextures } from './three/screenTextures'
import { buildWorkstationGroup } from './three/buildWorkstationGroup'

const ACT_CAPABILITY_COLORS = [0x00c6ff, 0x7c3aed, 0xec4899, 0xf59e0b, 0x10b981]

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

function lerp(a, b, t) {
  return a + (b - a) * t
}

function smoothstep(t) {
  const c = clamp(t, 0, 1)
  return c * c * (3 - 2 * c)
}

function checkWebGLAvailable() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

export default function Home3DStage({
  heroAnchorRef,
  aboutAnchorRef,
  servicesAnchorRef,
  activeCapabilityIdx,
  activeAboutIdx,
  activeServiceIdx,
  dragOffsetRef,
  onActChange,
}) {
  const { isDark } = useTheme()
  const canvasRef = useRef(null)
  const [webglReady] = useState(() => checkWebGLAvailable())

  // Keep latest reactive UI indices & theme in a ref so the 60fps WebGL loop reads without restarting
  const stateRef = useRef({
    isDark,
    activeCapabilityIdx,
    activeAboutIdx,
    activeServiceIdx,
    lastReportedAct: 0,
  })

  useEffect(() => {
    stateRef.current.isDark = isDark
    stateRef.current.activeCapabilityIdx = activeCapabilityIdx
    stateRef.current.activeAboutIdx = activeAboutIdx
    stateRef.current.activeServiceIdx = activeServiceIdx
  }, [isDark, activeCapabilityIdx, activeAboutIdx, activeServiceIdx])

  useEffect(() => {
    if (!webglReady) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return undefined
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08

    const scene = new THREE.Scene()

    const FOV = 36
    const CAM_Z = 11.5
    const camera = new THREE.PerspectiveCamera(
      FOV,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      60
    )
    camera.position.set(0, 0.15, CAM_Z)

    const setSize = () => {
      const vw = window.innerWidth
      const vh = Math.max(1, window.innerHeight)
      renderer.setSize(vw, vh, false)
      camera.aspect = vw / vh
      camera.updateProjectionMatrix()
    }
    setSize()

    // ==================== STUDIO LIGHTING RIG ====================
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35)
    scene.add(ambientLight)

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75)
    keyLight.position.set(5, 7, 8)
    scene.add(keyLight)

    const rimCyan = new THREE.PointLight(0x00ffc6, 5.2, 22)
    rimCyan.position.set(-4.5, 2.5, 4)
    scene.add(rimCyan)

    const rimViolet = new THREE.PointLight(0x7c3aed, 4.6, 22)
    rimViolet.position.set(4.5, -1.8, 3.5)
    scene.add(rimViolet)

    const rimPink = new THREE.PointLight(0xff6ec7, 3.2, 18)
    rimPink.position.set(0, 4.5, -3)
    scene.add(rimPink)

    // ==================== BUILD TEXTURES & 3D OBJECTS ====================
    const textures = createWorkstationTextures()
    const model = buildWorkstationGroup(textures)
    scene.add(model.rootGroup)

    // Initial screen & keyboard paint
    textures.drawKeyboard(
      stateRef.current.isDark,
      '#00ffc6'
    )
    textures.drawLaptopScreen({
      act: 0,
      capabilityIdx: stateRef.current.activeCapabilityIdx,
      aboutIdx: stateRef.current.activeAboutIdx,
      serviceIdx: stateRef.current.activeServiceIdx,
      isDark: stateRef.current.isDark,
      phase: 0,
    })
    textures.drawPhoneScreen({
      act: 0,
      capabilityIdx: stateRef.current.activeCapabilityIdx,
      serviceIdx: stateRef.current.activeServiceIdx,
      isDark: stateRef.current.isDark,
      phase: 0,
    })

    // Smooth damped simulation state
    const sim = {
      wx: 2.2,
      wy: 0.2,
      wz: 0,
      scale: 0.85,
      rotY: -0.34,
      rotX: 0.14,
      rotZ: 0,
      laptopX: -0.18,
      laptopY: -0.42,
      laptopZ: 0,
      laptopScale: 1,
      lidAngle: -0.32,
      phoneX: -1.62,
      phoneY: -0.05,
      phoneZ: 0.56,
      phoneRotY: 0.38,
      phoneRotZ: -0.1,
      phoneScale: 1,
      explodeFactor: 0,
      coreScale: 0.52,
      coreY: 0.1,
      lastThemeIsDark: null,
      lastCap: -1,
      lastAbout: -1,
      lastService: -1,
      lastAct: -1,
      lastTexTick: 0,
      opacity: 1,
    }

    const startTime = performance.now()
    let rafId = 0

    const animate = (now) => {
      rafId = window.requestAnimationFrame(animate)

      const tSec = prefersReducedMotion ? 0 : (now - startTime) * 0.001
      const vw = window.innerWidth
      const vh = Math.max(1, window.innerHeight)
      const isMobile = vw <= 991

      const hEl = heroAnchorRef.current
      const aEl = aboutAnchorRef.current
      const sEl = servicesAnchorRef.current
      if (!hEl || !aEl || !sEl) return

      const hRect = hEl.getBoundingClientRect()
      const aRect = aEl.getBoundingClientRect()
      const sRect = sEl.getBoundingClientRect()

      const scrollY = window.scrollY || window.pageYOffset || 0
      const focalScreenY = vh * 0.52
      const scrollTargetDocY = scrollY + focalScreenY

      const hCx = hRect.left + hRect.width * 0.5
      const hCy = hRect.top + hRect.height * 0.5
      const aCx = aRect.left + aRect.width * 0.5
      const aCy = aRect.top + aRect.height * 0.5
      const sCx = sRect.left + sRect.width * 0.5
      const sCy = sRect.top + sRect.height * 0.5

      const hAbsCy = hCy + scrollY
      const aAbsCy = aCy + scrollY
      const sAbsCy = sCy + scrollY

      // Continuous 3-Act scroll progress: p12 (0->1) Hero->About, p23 (0->1) About->Services
      const start12 = hAbsCy + 85
      const end12 = Math.max(start12 + 180, aAbsCy - 30)
      const p12 = scrollY < 14 ? 0 : smoothstep((scrollTargetDocY - start12) / (end12 - start12))

      const start23 = aAbsCy + 75
      const end23 = Math.max(start23 + 180, sAbsCy - 30)
      const p23 = smoothstep((scrollTargetDocY - start23) / (end23 - start23))

      const currentAct = p23 > 0.55 ? 2 : p12 > 0.55 ? 1 : 0
      if (stateRef.current.lastReportedAct !== currentAct) {
        stateRef.current.lastReportedAct = currentAct
        if (onActChange) onActChange(currentAct)
      }

      // Check exit visibility below Section 3
      const exitFade = clamp((sRect.bottom + 40) / 220, 0, 1)
      const midFlightMobileDip = isMobile
        ? 1 - 0.5 * (Math.sin(p12 * Math.PI) + Math.sin(p23 * Math.PI))
        : 1
      const targetOpacity = clamp(exitFade * midFlightMobileDip, 0, 1)
      sim.opacity = lerp(sim.opacity, targetOpacity, 0.22)
      canvas.style.opacity = sim.opacity.toFixed(3)

      // Skip GPU draw when faded out below Section 3
      if (sim.opacity <= 0.015) return

      // Interpolate anchor center & box fit size in screen space
      const hSize = Math.min(hRect.width, hRect.height * 1.18)
      const aSize = Math.min(aRect.width, aRect.height * 1.24)
      const sSize = Math.min(sRect.width, sRect.height * 1.18)

      const flightArc = Math.sin(p12 * Math.PI) + Math.sin(p23 * Math.PI)
      const arcOffsetX = isMobile
        ? 0
        : -Math.sin(p12 * Math.PI) * 58 + Math.sin(p23 * Math.PI) * 42

      const targetScreenX = lerp(lerp(hCx, aCx, p12), sCx, p23) + arcOffsetX
      const targetScreenY = lerp(lerp(hCy, aCy, p12), sCy, p23)
      const targetFitPx = lerp(lerp(hSize, aSize, p12), sSize, p23)

      // Convert viewport coordinates to world coordinates at z = 0
      const worldH = 2 * Math.tan((FOV * Math.PI) / 360) * CAM_Z
      const worldW = worldH * (vw / vh)
      const targetWx = (targetScreenX / vw - 0.5) * worldW
      const targetWy = -(targetScreenY / vh - 0.5) * worldH
      const targetWz = -flightArc * 0.95
      const rawWorldFit = (targetFitPx / vh) * worldH
      const targetScale = clamp(rawWorldFit / 3.45, 0.44, 1.24) * (1 - flightArc * 0.08)

      // Drag / pointer parallax offset
      const drag = dragOffsetRef?.current || { yaw: 0, pitch: 0, isDragging: false }
      if (!drag.isDragging) {
        drag.yaw *= 0.93
        drag.pitch *= 0.93
      }

      // 3-Act Rotations: dramatic 360-degree sculptural transforms between sections
      const targetRotY =
        p12 * (Math.PI * 2 + 0.68) +
        p23 * (Math.PI * 2 - 0.58) -
        0.34 +
        drag.yaw +
        (prefersReducedMotion ? 0 : Math.sin(tSec * 0.65) * 0.08)
      const targetRotX =
        lerp(lerp(0.16, 0.24, p12), 0.14, p23) +
        flightArc * 0.18 +
        drag.pitch +
        (prefersReducedMotion ? 0 : Math.cos(tSec * 0.55) * 0.03)
      const targetRotZ = Math.sin(p12 * Math.PI) * -0.14 + Math.sin(p23 * Math.PI) * 0.12

      const smooth = 0.11
      sim.wx = lerp(sim.wx, targetWx, smooth + 0.05)
      sim.wy = lerp(sim.wy, targetWy, smooth + 0.05)
      sim.wz = lerp(sim.wz, targetWz, smooth)
      sim.scale = lerp(sim.scale, targetScale, smooth + 0.04)
      sim.rotY = lerp(sim.rotY, targetRotY, smooth)
      sim.rotX = lerp(sim.rotX, targetRotX, smooth)
      sim.rotZ = lerp(sim.rotZ, targetRotZ, smooth)

      model.rootGroup.position.set(sim.wx, sim.wy, sim.wz)
      model.rootGroup.scale.setScalar(sim.scale)
      model.rootGroup.rotation.set(sim.rotX, sim.rotY, sim.rotZ)

      // ==================== SUB-OBJECT KINEMATICS PER ACT ====================
      const s = stateRef.current
      const isMobileServiceFocus = currentAct === 2 && s.activeServiceIdx === 1

      // Laptop pose morphing across Act I -> Act II (Arch) -> Act III (Service)
      const targetLaptopX = isMobileServiceFocus ? 0.45 : lerp(lerp(-0.14, 0.05, p12), -0.12, p23)
      const targetLaptopY = isMobileServiceFocus
        ? -0.45
        : lerp(lerp(-0.44, -0.78, p12), -0.44, p23)
      const targetLaptopZ = isMobileServiceFocus ? -0.58 : 0
      const targetLaptopScale = isMobileServiceFocus ? 0.72 : lerp(lerp(1.0, 0.86, p12), 0.98, p23)
      const targetLidAngle = lerp(lerp(-0.3, -0.48, p12), -0.28, p23)

      sim.laptopX = lerp(sim.laptopX, targetLaptopX, 0.1)
      sim.laptopY = lerp(sim.laptopY, targetLaptopY, 0.1)
      sim.laptopZ = lerp(sim.laptopZ, targetLaptopZ, 0.1)
      sim.laptopScale = lerp(sim.laptopScale, targetLaptopScale, 0.1)
      sim.lidAngle = lerp(sim.lidAngle, targetLidAngle, 0.1)

      model.laptopGroup.position.set(sim.laptopX, sim.laptopY, sim.laptopZ)
      model.laptopGroup.scale.setScalar(sim.laptopScale)
      model.lidPivot.rotation.x = sim.lidAngle

      // Smartphone pose morphing (swirls into foreground spotlight on Mobile Apps service!)
      const bobY = prefersReducedMotion ? 0 : Math.sin(tSec * 1.45) * 0.07
      const targetPhoneX = isMobileServiceFocus ? -0.48 : lerp(lerp(-1.58, -1.35, p12), -1.48, p23)
      const targetPhoneY = (isMobileServiceFocus ? 0.04 : lerp(lerp(-0.08, 0.22, p12), 0.02, p23)) + bobY
      const targetPhoneZ = isMobileServiceFocus ? 0.88 : lerp(lerp(0.54, 0.65, p12), 0.56, p23)
      const targetPhoneRotY = isMobileServiceFocus ? 0.18 : lerp(lerp(0.36, 0.45, p12), 0.34, p23)
      const targetPhoneRotZ = isMobileServiceFocus ? -0.04 : lerp(lerp(-0.1, -0.06, p12), -0.09, p23)
      const targetPhoneScale = isMobileServiceFocus ? 1.42 : lerp(lerp(1.0, 0.94, p12), 1.08, p23)

      sim.phoneX = lerp(sim.phoneX, targetPhoneX, 0.1)
      sim.phoneY = lerp(sim.phoneY, targetPhoneY, 0.1)
      sim.phoneZ = lerp(sim.phoneZ, targetPhoneZ, 0.1)
      sim.phoneRotY = lerp(sim.phoneRotY, targetPhoneRotY, 0.1)
      sim.phoneRotZ = lerp(sim.phoneRotZ, targetPhoneRotZ, 0.1)
      sim.phoneScale = lerp(sim.phoneScale, targetPhoneScale, 0.1)

      model.phoneGroup.position.set(sim.phoneX, sim.phoneY, sim.phoneZ)
      model.phoneGroup.rotation.set(0, sim.phoneRotY, sim.phoneRotZ)
      model.phoneGroup.scale.setScalar(sim.phoneScale)

      // Exploding Architectural Layers (hidden cleanly behind hinge in Hero, emerging above laptop in Act II)
      const targetExplode = p12 * (1 - p23 * 0.72)
      sim.explodeFactor = lerp(sim.explodeFactor, targetExplode, 0.09)

      const targetCoreY = lerp(lerp(0.05, 0.52, p12), 0.12, p23)
      const targetCoreZ = lerp(lerp(-0.1, -0.25, p12), -0.1, p23)
      const targetCoreScale = lerp(lerp(0.95, 1.0, p12), 0.92, p23)
      sim.coreY = lerp(sim.coreY, targetCoreY, 0.1)
      sim.coreScale = lerp(sim.coreScale, targetCoreScale, 0.1)
      model.coreGroup.position.set(0, sim.coreY, targetCoreZ)
      model.coreGroup.scale.setScalar(sim.coreScale)

      model.layerPlates.forEach((layer, idx) => {
        const restZ = -1.1
        const basePlateY = -0.1 + idx * 0.08
        const explodedPlateY = 0.28 + idx * 0.44
        const layerVis = smoothstep(sim.explodeFactor * 1.35)
        layer.group.position.set(
          0.16 * sim.explodeFactor,
          lerp(basePlateY, explodedPlateY, sim.explodeFactor) +
            (prefersReducedMotion ? 0 : Math.sin(tSec * 1.5 + idx * 0.9) * 0.04),
          lerp(restZ, 0.18, sim.explodeFactor)
        )
        layer.group.scale.setScalar(lerp(0.32, 1.0, layerVis))
        layer.group.rotation.y = (prefersReducedMotion ? 0 : tSec * 0.3) + idx * 0.35
        layer.mat.opacity = lerp(0.0, 0.36, layerVis)
        layer.edgeMat.opacity = lerp(0.0, 0.92, layerVis)
      })

      // Orbital Ring & Satellite Motion (Ring 0 stays behind display, Ring 1 spins beneath base)
      model.rings.forEach((ring, idx) => {
        const dir = idx === 0 ? 1 : -1
        ring.rotation.z += prefersReducedMotion ? 0 : 0.004 * dir
      })

      model.nodes.forEach((node, idx) => {
        const ang = node.phase + (prefersReducedMotion ? 0 : tSec * node.speed)
        if (idx % 2 === 0) {
          // Orbit perimeter of rear backdrop halo (z strictly behind display glass)
          node.mesh.position.set(
            Math.cos(ang) * 2.38,
            Math.sin(ang) * 2.38 + 0.36,
            -1.68
          )
        } else {
          // Orbit flat anti-gravity ring cleanly beneath laptop chassis
          node.mesh.position.set(
            Math.cos(ang) * 1.92,
            -0.76 + Math.sin(ang) * 0.12,
            Math.sin(ang) * 1.92 + 0.05
          )
        }
        node.mesh.rotation.x += 0.02
        node.mesh.rotation.y += 0.025
      })

      // ==================== ADAPTIVE THEME MATERIALS ====================
      if (sim.lastThemeIsDark !== s.isDark) {
        sim.lastThemeIsDark = s.isDark
        model.materials.chassisMat.color.setHex(s.isDark ? 0x1e293b : 0xe2e8f0)
        model.materials.phoneRailMat.color.setHex(s.isDark ? 0x334155 : 0xcbd5e1)
        model.materials.tpMat.color.setHex(s.isDark ? 0x0f172a : 0xcbd5e1)
        ambientLight.intensity = s.isDark ? 1.5 : 1.75
        rimCyan.intensity = s.isDark ? 6.5 : 4.2
        rimViolet.intensity = s.isDark ? 5.8 : 3.8
        textures.drawKeyboard(s.isDark, s.isDark ? '#00ffc6' : '#006cff')
      }

      const activeColorIdx =
        currentAct === 2
          ? s.activeServiceIdx
          : currentAct === 1
            ? s.activeAboutIdx
            : s.activeCapabilityIdx
      const accentHex = ACT_CAPABILITY_COLORS[activeColorIdx % ACT_CAPABILITY_COLORS.length]
      model.materials.emblemMat.color.setHex(accentHex)
      model.materials.accentStripMat.color.setHex(accentHex)

      // Update live screen textures cleanly (~8 FPS for smooth animated wave & bars or instantly on tab change)
      const stateChanged =
        sim.lastCap !== s.activeCapabilityIdx ||
        sim.lastAbout !== s.activeAboutIdx ||
        sim.lastService !== s.activeServiceIdx ||
        sim.lastAct !== currentAct
      if (stateChanged || now - sim.lastTexTick > 110) {
        sim.lastCap = s.activeCapabilityIdx
        sim.lastAbout = s.activeAboutIdx
        sim.lastService = s.activeServiceIdx
        sim.lastAct = currentAct
        sim.lastTexTick = now

        textures.drawLaptopScreen({
          act: currentAct,
          capabilityIdx: s.activeCapabilityIdx,
          aboutIdx: s.activeAboutIdx,
          serviceIdx: s.activeServiceIdx,
          isDark: s.isDark,
          phase: tSec,
        })
        textures.drawPhoneScreen({
          act: currentAct,
          capabilityIdx: s.activeCapabilityIdx,
          serviceIdx: s.activeServiceIdx,
          isDark: s.isDark,
          phase: tSec,
        })
      }

      renderer.render(scene, camera)
    }

    rafId = window.requestAnimationFrame(animate)
    window.addEventListener('resize', setSize)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', setSize)
      textures.dispose()
      model.dispose()
      renderer.dispose()
    }
  }, [
    webglReady,
    heroAnchorRef,
    aboutAnchorRef,
    servicesAnchorRef,
    dragOffsetRef,
    onActChange,
  ])

  if (!webglReady) return null

  return (
    <canvas
      ref={canvasRef}
      className="home-3d-canvas"
      aria-hidden="true"
    />
  )
}
