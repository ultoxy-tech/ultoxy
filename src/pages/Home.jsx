import { useState, useRef, useCallback } from 'react'
import SEO from '../components/SEO'
import HeroSection from '../components/HeroSection'
import HomeSections from '../components/HomeSections'
import Home3DStage from '../components/Home3DStage'
import { seoConfig } from '../data/companyData'

export default function Home() {
  const heroAnchorRef = useRef(null)
  const aboutAnchorRef = useRef(null)
  const servicesAnchorRef = useRef(null)

  const [activeCapabilityIdx, setActiveCapabilityIdx] = useState(0)
  const [activeAboutIdx, setActiveAboutIdx] = useState(0)
  const [activeServiceIdx, setActiveServiceIdx] = useState(0)
  const [currentAct, setCurrentAct] = useState(0)

  // Zero-re-render 3D pointer drag / hover tilt shared with Home3DStage
  const dragOffsetRef = useRef({
    yaw: 0,
    pitch: 0,
    isDragging: false,
    lastX: 0,
    lastY: 0,
  })

  const stagePointerHandlers = {
    onPointerDown: useCallback((e) => {
      dragOffsetRef.current.isDragging = true
      dragOffsetRef.current.lastX = e.clientX
      dragOffsetRef.current.lastY = e.clientY
    }, []),
    onPointerMove: useCallback((e) => {
      const drag = dragOffsetRef.current
      if (drag.isDragging) {
        const dx = e.clientX - drag.lastX
        const dy = e.clientY - drag.lastY
        drag.lastX = e.clientX
        drag.lastY = e.clientY
        drag.yaw = Math.max(-1.6, Math.min(1.6, drag.yaw + dx * 0.008))
        drag.pitch = Math.max(-0.55, Math.min(0.55, drag.pitch + dy * 0.006))
        return
      }
      const rect = e.currentTarget.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        const nx = (e.clientX - rect.left) / rect.width - 0.5
        const ny = (e.clientY - rect.top) / rect.height - 0.5
        drag.yaw = nx * 0.36
        drag.pitch = ny * 0.22
      }
    }, []),
    onPointerUp: useCallback(() => {
      dragOffsetRef.current.isDragging = false
    }, []),
    onPointerLeave: useCallback(() => {
      dragOffsetRef.current.isDragging = false
    }, []),
  }

  return (
    <div className="ultoxy-home-root">
      <SEO
        title={seoConfig.pages.home.title}
        description={seoConfig.pages.home.description}
      />

      <HeroSection
        heroAnchorRef={heroAnchorRef}
        activeCapabilityIdx={activeCapabilityIdx}
        onSelectCapability={setActiveCapabilityIdx}
        stagePointerHandlers={stagePointerHandlers}
        currentAct={currentAct}
      />

      <HomeSections
        aboutAnchorRef={aboutAnchorRef}
        servicesAnchorRef={servicesAnchorRef}
        activeAboutIdx={activeAboutIdx}
        onSelectAbout={setActiveAboutIdx}
        activeServiceIdx={activeServiceIdx}
        onSelectService={setActiveServiceIdx}
        stagePointerHandlers={stagePointerHandlers}
      />

      <Home3DStage
        heroAnchorRef={heroAnchorRef}
        aboutAnchorRef={aboutAnchorRef}
        servicesAnchorRef={servicesAnchorRef}
        activeCapabilityIdx={activeCapabilityIdx}
        activeAboutIdx={activeAboutIdx}
        activeServiceIdx={activeServiceIdx}
        dragOffsetRef={dragOffsetRef}
        onActChange={setCurrentAct}
      />
    </div>
  )
}
