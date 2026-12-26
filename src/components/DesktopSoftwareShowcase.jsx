import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import {
  Monitor,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Play,
  Pause,
  Lock,
  ArrowUpRight,
  CheckCircle2,
  Wallet,
  Calendar,
  Printer,
  Database,
} from 'lucide-react'
import { desktopSoftwareFlagship } from '../data/desktopSoftwareData'
import './DesktopSoftwareShowcase.css'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1]

const PILLAR_ICONS = {
  'pillar-payroll': Wallet,
  'pillar-attendance': Calendar,
  'pillar-print': Printer,
  'pillar-vault': Database,
}

const DS_MONITOR_VARIANTS = {
  enter: (direction) => ({
    x: direction >= 0 ? '24%' : '-24%',
    rotateY: direction >= 0 ? 14 : -14,
    scale: 0.94,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    rotateY: 0,
    scale: 1,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 30, mass: 0.85 },
      rotateY: { duration: 0.45, ease: EASE_OUT_EXPO },
      scale: { duration: 0.38, ease: EASE_OUT_EXPO },
      opacity: { duration: 0.25 },
      filter: { duration: 0.24 },
    },
  },
  exit: (direction) => ({
    x: direction >= 0 ? '-20%' : '20%',
    rotateY: direction >= 0 ? -12 : 12,
    scale: 0.94,
    opacity: 0,
    filter: 'blur(4px)',
    transition: {
      x: { type: 'spring', stiffness: 300, damping: 32 },
      opacity: { duration: 0.2 },
      filter: { duration: 0.2 },
    },
  }),
}

const DS_LIGHTBOX_VARIANTS = {
  enter: (direction) => ({
    x: direction >= 0 ? 220 : -220,
    scale: 0.82,
    rotateY: direction >= 0 ? 22 : -22,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    scale: 1,
    rotateY: 0,
    opacity: 1,
    filter: 'blur(0px)',
    transition: {
      x: { type: 'spring', stiffness: 330, damping: 30, mass: 0.84 },
      scale: { type: 'spring', stiffness: 310, damping: 28 },
      rotateY: { duration: 0.48, ease: EASE_OUT_EXPO },
      opacity: { duration: 0.26 },
      filter: { duration: 0.26 },
    },
  },
  exit: (direction) => ({
    x: direction >= 0 ? -220 : 220,
    scale: 0.82,
    rotateY: direction >= 0 ? -22 : 22,
    opacity: 0,
    filter: 'blur(4px)',
    transition: {
      x: { type: 'spring', stiffness: 310, damping: 32 },
      scale: { duration: 0.24 },
      opacity: { duration: 0.2 },
      filter: { duration: 0.2 },
    },
  }),
}

const DS_CAPTION_VARIANTS = {
  enter: (direction) => ({
    y: direction >= 0 ? 10 : -10,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.28, ease: EASE_OUT_EXPO },
  },
  exit: (direction) => ({
    y: direction >= 0 ? -10 : 10,
    opacity: 0,
    transition: { duration: 0.18 },
  }),
}

export default function DesktopSoftwareShowcase() {
  const prefersReducedMotion = useReducedMotion()
  const screens = desktopSoftwareFlagship.screens
  const totalScreens = screens.length

  const [[activeIdx, direction], setActiveScreen] = useState([0, 1])
  const [[lightboxIdx, lightboxDir], setLightboxState] = useState([null, 1])
  const [isPaused, setIsPaused] = useState(false)

  // Pointer-driven subtle 3D monitor tilt
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springConfig = { stiffness: 150, damping: 24, mass: 0.7 }
  const tiltX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [2.4, -2.4]),
    springConfig
  )
  const tiltY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-3.2, 3.2]),
    springConfig
  )

  const handleStageMouseMove = (e) => {
    if (prefersReducedMotion) return
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handleStageMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  // Gentle auto-tour across modules until user interacts or opens lightbox
  useEffect(() => {
    if (isPaused || lightboxIdx !== null || prefersReducedMotion) return
    const timer = setInterval(() => {
      setActiveScreen(([prevIdx]) => [(prevIdx + 1) % totalScreens, 1])
    }, 5000)
    return () => clearInterval(timer)
  }, [isPaused, lightboxIdx, prefersReducedMotion, totalScreens])

  // Keyboard support and scroll lock when fullscreen lightbox is open
  useEffect(() => {
    if (lightboxIdx === null) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxState([null, 1])
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        setLightboxState(([prevIdx]) =>
          prevIdx === null ? [null, 1] : [(prevIdx + 1) % totalScreens, 1]
        )
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setLightboxState(([prevIdx]) =>
          prevIdx === null
            ? [null, -1]
            : [(prevIdx - 1 + totalScreens) % totalScreens, -1]
        )
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIdx, totalScreens])

  const selectScreen = (nextIdx) => {
    setIsPaused(true)
    setActiveScreen(([prevIdx]) => {
      if (nextIdx === prevIdx) return [nextIdx, 1]
      return [nextIdx, nextIdx > prevIdx ? 1 : -1]
    })
  }

  const stepScreen = (delta) => {
    setIsPaused(true)
    setActiveScreen(([prevIdx]) => [
      (prevIdx + delta + totalScreens) % totalScreens,
      delta >= 0 ? 1 : -1,
    ])
  }

  const openLightbox = (idx) => {
    setIsPaused(true)
    setLightboxState([idx, 1])
  }

  const closeLightbox = () => {
    setLightboxState([null, 1])
  }

  const stepLightbox = (delta) => {
    setLightboxState(([prevIdx]) => {
      if (prevIdx === null) return [null, 1]
      const nextIdx = (prevIdx + delta + totalScreens) % totalScreens
      return [nextIdx, delta >= 0 ? 1 : -1]
    })
  }

  const jumpLightbox = (targetIdx) => {
    setLightboxState(([prevIdx]) => {
      if (prevIdx === null || targetIdx === prevIdx) return [targetIdx, 1]
      return [targetIdx, targetIdx > prevIdx ? 1 : -1]
    })
  }

  const currentScreen = screens[activeIdx] || screens[0]
  const lightboxScreen = lightboxIdx !== null ? screens[lightboxIdx] : null
  const prevLbIdx =
    lightboxIdx !== null ? (lightboxIdx - 1 + totalScreens) % totalScreens : 0
  const nextLbIdx =
    lightboxIdx !== null ? (lightboxIdx + 1) % totalScreens : 0
  const prevLbScreen = lightboxIdx !== null ? screens[prevLbIdx] : null
  const nextLbScreen = lightboxIdx !== null ? screens[nextLbIdx] : null

  return (
    <section className="ds-section" id="desktop-software">
      {/* Subtle Ambient Lighting + Architectural Grid Backdrop */}
      <div className="ds-ambient-canvas" aria-hidden="true">
        <div className="ds-dot-grid" />
        <div className="ds-glow-orb ds-glow-orb--mint" />
        <div className="ds-glow-orb ds-glow-orb--blue" />
      </div>

      <div className="container ds-container">
        {/* ===============================================================
            1. EDITORIAL SECTION HEADER & TELEMETRY SPEC STRIP
            =============================================================== */}
        <motion.div
          className="ds-header"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <div className="ds-header-top">
            <div className="ds-eyebrow-pill">
              <span className="ds-beacon-dot" aria-hidden="true" />
              <Monitor size={13} />
              <span>DESKTOP SOFTWARE ENGINEERING // FLAGSHIP SYSTEM</span>
              <span className="ds-eyebrow-sep">/</span>
              <span className="ds-eyebrow-count">01 PRODUCTION SUITE</span>
            </div>

            <Link
              to={`/contact?project=${encodeURIComponent(desktopSoftwareFlagship.name)}`}
              className="ds-inquire-cta"
            >
              <span>Request Custom Desktop Software</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="ds-title-row">
            <div>
              <h2 className="ds-title">
                Dongre Hospital{' '}
                <span className="ds-headline-gradient">HR &amp; Payroll</span>{' '}
                Desktop Suite
              </h2>
              <p className="ds-subtitle">{desktopSoftwareFlagship.summary}</p>
            </div>

            <div className="ds-specs-grid">
              {desktopSoftwareFlagship.architectureSpecs.map((spec) => (
                <div key={spec.code} className="ds-spec-chip">
                  <span className="ds-spec-code">{spec.code}</span>
                  <span className="ds-spec-label">{spec.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ===============================================================
            2. INTERACTIVE 3D DESKTOP WORKSPACE EXHIBITION
            =============================================================== */}
        <motion.div
          className="ds-workspace-shell"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        >
          {/* Left Module Navigator Rail (F1–F8 + Modals) */}
          <div className="ds-module-dock">
            <div className="ds-dock-header">
              <div>
                <span className="ds-dock-kicker">APPLICATION WORKFLOW</span>
                <h3 className="ds-dock-heading">
                  {totalScreens} Live Desktop Modules
                </h3>
              </div>

              <button
                type="button"
                className={`ds-tour-btn ${!isPaused ? 'is-playing' : ''}`}
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={
                  isPaused ? 'Resume module auto-tour' : 'Pause module auto-tour'
                }
              >
                {isPaused ? <Play size={12} /> : <Pause size={12} />}
                <span>{isPaused ? 'Auto Tour' : 'Live Tour'}</span>
              </button>
            </div>

            <div
              className="ds-module-list"
              role="tablist"
              aria-label="Dongre Hospital desktop software modules"
            >
              {screens.map((screen, idx) => {
                const isActive = idx === activeIdx
                return (
                  <button
                    key={screen.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ds-module-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => selectScreen(idx)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="dsActiveModulePill"
                        className="ds-module-active-bg"
                        transition={{
                          type: 'spring',
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}

                    <span className="ds-module-key">{screen.shortcut}</span>
                    <span className="ds-module-label">{screen.shortLabel}</span>
                    <span className="ds-module-index">
                      {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Right 3D Pointer-Responsive Desktop Monitor Stage */}
          <div
            className="ds-monitor-column"
            onMouseMove={handleStageMouseMove}
            onMouseLeave={handleStageMouseLeave}
          >
            <motion.div
              className="ds-monitor-card"
              style={
                prefersReducedMotion
                  ? undefined
                  : { rotateX: tiltX, rotateY: tiltY }
              }
            >
              {/* Desktop Application Window Chrome */}
              <div className="ds-window-chrome">
                <div className="ds-chrome-left">
                  <div className="ds-traffic-dots" aria-hidden="true">
                    <span className="ds-dot ds-dot-red" />
                    <span className="ds-dot ds-dot-amber" />
                    <span className="ds-dot ds-dot-green" />
                  </div>
                  <div className="ds-chrome-title">
                    <Monitor size={12} />
                    <span>
                      Dongre Hospital HR • [{currentScreen.shortcut}]{' '}
                      {currentScreen.shortLabel}
                    </span>
                  </div>
                </div>

                <div className="ds-chrome-actions">
                  <span className="ds-db-status-pill">
                    <Lock size={10} />
                    <span>SQLite Ready (0ms)</span>
                  </span>

                  <div className="ds-chrome-nav">
                    <button
                      type="button"
                      className="ds-nav-mini-btn"
                      onClick={() => stepScreen(-1)}
                      aria-label="Previous desktop module"
                    >
                      <ChevronLeft size={15} />
                    </button>
                    <button
                      type="button"
                      className="ds-nav-mini-btn"
                      onClick={() => stepScreen(1)}
                      aria-label="Next desktop module"
                    >
                      <ChevronRight size={15} />
                    </button>
                    <button
                      type="button"
                      className="ds-expand-btn"
                      onClick={() => openLightbox(activeIdx)}
                      aria-label={`Open fullscreen preview of ${currentScreen.title}`}
                    >
                      <Maximize2 size={12} />
                      <span>Fullscreen</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Screen Viewport with 3D Directional Transition */}
              <div
                className="ds-screen-viewport"
                role="button"
                tabIndex={0}
                onClick={() => openLightbox(activeIdx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openLightbox(activeIdx)
                  }
                }}
                aria-label={`Inspect ${currentScreen.title} fullscreen`}
              >
                <AnimatePresence
                  initial={false}
                  custom={direction}
                  mode="popLayout"
                >
                  <motion.div
                    key={currentScreen.id}
                    custom={direction}
                    variants={DS_MONITOR_VARIANTS}
                    initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
                    animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
                    exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                    className="ds-screen-slide"
                  >
                    <img
                      src={currentScreen.image}
                      alt={`Dongre Hospital HR & Payroll Desktop App — ${currentScreen.title}`}
                      className="ds-screen-img"
                      draggable={false}
                    />
                    <motion.span
                      key={`monitor-sheen-${currentScreen.id}`}
                      className="ds-sheen-sweep"
                      aria-hidden="true"
                      initial={{ x: '-140%', opacity: 0.75 }}
                      animate={{ x: '220%', opacity: 0 }}
                      transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                    />
                  </motion.div>
                </AnimatePresence>

                <span className="ds-screen-hover-chip">
                  <Maximize2 size={12} />
                  <span>Inspect Screenshot ({activeIdx + 1}/{totalScreens})</span>
                </span>
              </div>

              {/* Active Module Info Bar Synced Under Viewport */}
              <div className="ds-active-dossier">
                <AnimatePresence
                  initial={false}
                  custom={direction}
                  mode="wait"
                >
                  <motion.div
                    key={currentScreen.id}
                    custom={direction}
                    variants={DS_CAPTION_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="ds-dossier-inner"
                  >
                    <div className="ds-dossier-text">
                      <div className="ds-dossier-title-row">
                        <span className="ds-dossier-badge">
                          SCREEN {activeIdx + 1 < 10 ? `0${activeIdx + 1}` : activeIdx + 1}{' '}
                          / {totalScreens} • KEY {currentScreen.shortcut}
                        </span>
                        <h3 className="ds-dossier-title">
                          {currentScreen.title}
                        </h3>
                      </div>
                      <p className="ds-dossier-desc">{currentScreen.caption}</p>
                    </div>

                    <div className="ds-dossier-highlights">
                      {currentScreen.highlights.map((feat) => (
                        <span key={feat} className="ds-highlight-pill">
                          <CheckCircle2 size={12} />
                          <span>{feat}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* ===============================================================
            3. FOUR CORE DESKTOP ENGINEERING PILLARS
            =============================================================== */}
        <div className="ds-pillars-grid">
          {desktopSoftwareFlagship.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.id] || Monitor
            return (
              <motion.article
                key={pillar.id}
                className={`ds-pillar-card ds-pillar-${pillar.accent}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.08,
                  ease: EASE_OUT_EXPO,
                }}
              >
                <div className="ds-pillar-head">
                  <span className="ds-pillar-icon">
                    <Icon size={17} />
                  </span>
                  <span className="ds-pillar-kicker">{pillar.kicker}</span>
                </div>
                <h3 className="ds-pillar-title">{pillar.title}</h3>
                <p className="ds-pillar-desc">{pillar.description}</p>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* =================================================================
          4. FULLSCREEN WIDESCREEN 3D COVERFLOW LIGHTBOX
          ================================================================= */}
      <AnimatePresence>
        {lightboxScreen && (
          <motion.div
            className="ds-lb-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="ds-lb-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={`Dongre Hospital HR — ${lightboxScreen.title}`}
              initial={{ scale: 0.93, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="ds-lb-ambient-orb" aria-hidden="true" />

              {/* Top Header Row */}
              <div className="ds-lb-topbar">
                <div className="ds-lb-header-meta">
                  <span className="ds-lb-index-pill">
                    <span className="ds-lb-live-dot" aria-hidden="true" />
                    DONGRE HOSPITAL HR • MODULE{' '}
                    {lightboxIdx + 1 < 10
                      ? `0${lightboxIdx + 1}`
                      : lightboxIdx + 1}{' '}
                    / {totalScreens}
                  </span>
                  <span className="ds-lb-hint">
                    Swipe, Click Side Screens, or ← →
                  </span>
                </div>

                <button
                  type="button"
                  className="ds-lb-close"
                  onClick={closeLightbox}
                  aria-label="Close desktop screenshot viewer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* 10-Segment Slide Progress Bar */}
              <div
                className="ds-lb-progress-rail"
                role="tablist"
                aria-label="Desktop screenshot progress"
              >
                {screens.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === lightboxIdx}
                    aria-label={`Jump to module ${idx + 1}: ${shot.title}`}
                    className={`ds-lb-progress-seg ${
                      idx === lightboxIdx
                        ? 'is-active'
                        : idx < lightboxIdx
                          ? 'is-visited'
                          : ''
                    }`}
                    onClick={() => jumpLightbox(idx)}
                  />
                ))}
              </div>

              {/* Widescreen 3D Coverflow Stage */}
              <div className="ds-lb-stage">
                <button
                  type="button"
                  className="ds-lb-arrow ds-lb-arrow--prev"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous desktop screen"
                >
                  <ChevronLeft size={19} />
                </button>

                {prevLbScreen && (
                  <motion.button
                    key={`ds-ghost-prev-${prevLbScreen.id}`}
                    type="button"
                    className="ds-lb-ghost is-prev"
                    onClick={() => stepLightbox(-1)}
                    aria-label={`Previous: ${prevLbScreen.title}`}
                    initial={{ opacity: 0, x: -24, rotateY: 26, scale: 0.78 }}
                    animate={{ opacity: 0.72, x: 0, rotateY: 20, scale: 0.84 }}
                    whileHover={{
                      opacity: 0.96,
                      scale: 0.88,
                      rotateY: 12,
                      x: -4,
                    }}
                    transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                  >
                    <div className="ds-lb-ghost-frame">
                      <img
                        src={prevLbScreen.image}
                        alt=""
                        draggable={false}
                      />
                    </div>
                    <span className="ds-lb-ghost-tag">
                      [{prevLbScreen.shortcut}] PREV
                    </span>
                  </motion.button>
                )}

                <div className="ds-lb-monitor-stage">
                  <motion.div
                    className="ds-lb-monitor-bezel"
                    drag={prefersReducedMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.28}
                    whileDrag={{ scale: 0.98 }}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55 || info.velocity.x < -380) {
                        stepLightbox(1)
                      } else if (
                        info.offset.x > 55 ||
                        info.velocity.x > 380
                      ) {
                        stepLightbox(-1)
                      }
                    }}
                  >
                    <div className="ds-lb-monitor-viewport">
                      <AnimatePresence
                        initial={false}
                        custom={lightboxDir}
                        mode="popLayout"
                      >
                        <motion.div
                          key={lightboxScreen.id}
                          custom={lightboxDir}
                          variants={DS_LIGHTBOX_VARIANTS}
                          initial={
                            prefersReducedMotion ? { opacity: 0 } : 'enter'
                          }
                          animate={
                            prefersReducedMotion ? { opacity: 1 } : 'center'
                          }
                          exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                          className="ds-lb-slide"
                        >
                          <img
                            src={lightboxScreen.image}
                            alt={`Dongre Hospital HR — ${lightboxScreen.title}`}
                            draggable={false}
                          />
                          <motion.span
                            key={`ds-lb-sheen-${lightboxScreen.id}`}
                            className="ds-sheen-sweep"
                            aria-hidden="true"
                            initial={{ x: '-140%', opacity: 0.85 }}
                            animate={{ x: '220%', opacity: 0 }}
                            transition={{
                              duration: 0.85,
                              ease: EASE_OUT_EXPO,
                            }}
                          />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </div>

                {nextLbScreen && (
                  <motion.button
                    key={`ds-ghost-next-${nextLbScreen.id}`}
                    type="button"
                    className="ds-lb-ghost is-next"
                    onClick={() => stepLightbox(1)}
                    aria-label={`Next: ${nextLbScreen.title}`}
                    initial={{ opacity: 0, x: 24, rotateY: -26, scale: 0.78 }}
                    animate={{ opacity: 0.72, x: 0, rotateY: -20, scale: 0.84 }}
                    whileHover={{
                      opacity: 0.96,
                      scale: 0.88,
                      rotateY: -12,
                      x: 4,
                    }}
                    transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                  >
                    <div className="ds-lb-ghost-frame">
                      <img
                        src={nextLbScreen.image}
                        alt=""
                        draggable={false}
                      />
                    </div>
                    <span className="ds-lb-ghost-tag">
                      [{nextLbScreen.shortcut}] NEXT
                    </span>
                  </motion.button>
                )}

                <button
                  type="button"
                  className="ds-lb-arrow ds-lb-arrow--next"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next desktop screen"
                >
                  <ChevronRight size={19} />
                </button>
              </div>

              {/* Animated Title & Caption */}
              <div className="ds-lb-meta">
                <AnimatePresence
                  initial={false}
                  custom={lightboxDir}
                  mode="wait"
                >
                  <motion.div
                    key={lightboxScreen.id}
                    custom={lightboxDir}
                    variants={DS_CAPTION_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="ds-lb-caption-block"
                  >
                    <h3 className="ds-lb-title">{lightboxScreen.title}</h3>
                    <p className="ds-lb-caption">{lightboxScreen.caption}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Widescreen Filmstrip Thumbnail Dock */}
              <div
                className="ds-lb-thumb-rail"
                aria-label="All desktop screenshots thumbnails"
              >
                {screens.map((shot, idx) => {
                  const isActive = idx === lightboxIdx
                  return (
                    <motion.button
                      key={shot.id}
                      type="button"
                      className={`ds-lb-thumb-btn ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => jumpLightbox(idx)}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.94 }}
                      aria-label={`View ${shot.title}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="dsLbThumbRing"
                          className="ds-lb-thumb-ring"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="ds-lb-thumb-frame">
                        <img src={shot.image} alt="" draggable={false} />
                      </span>
                      <span className="ds-lb-thumb-num">{shot.shortcut}</span>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
