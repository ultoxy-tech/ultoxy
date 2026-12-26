import { useState, useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react'
import './InitialPageLoader.css'

const BOOT_STAGES = [
  {
    minPct: 0,
    code: 'STAGE 01 // CORE BOOT',
    headline: 'Initializing Ultoxy Architecture',
    detail: 'Booting modern software engineering environment & design system...',
  },
  {
    minPct: 26,
    code: 'STAGE 02 // 3D ENGINE',
    headline: 'Calibrating Interactive 3D Workspace',
    detail: 'Synthesizing real-time WebGL hardware models & spatial motion...',
  },
  {
    minPct: 56,
    code: 'STAGE 03 // CLOUD SYSTEMS',
    headline: 'Synchronizing Digital Solutions',
    detail: 'Loading Web Platforms, Flutter Mobile Apps, Custom ERP & Growth tools...',
  },
  {
    minPct: 86,
    code: 'STAGE 04 // SYSTEM READY',
    headline: 'Welcome to Ultoxy Technologies',
    detail: 'Precision software, digital products & scalable platforms ready.',
  },
]

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1]

export default function InitialPageLoader({ onComplete }) {
  const prefersReducedMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)
  const completedRef = useRef(false)
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const baseDuration = prefersReducedMotion ? 550 : 2350
    let rafStartTime = null
    let pageReady = document.readyState === 'complete'
    const onLoad = () => {
      pageReady = true
    }
    if (!pageReady) {
      window.addEventListener('load', onLoad, { once: true })
    }

    let rafId = 0
    let exitTimer = 0
    let unmountTimer = 0

    const tick = (now) => {
      if (rafStartTime === null) {
        rafStartTime = now
      }
      const elapsed = Math.max(0, now - rafStartTime)
      const rawRatio = Math.max(0, Math.min(1, elapsed / baseDuration))
      // Balanced precision ease so every boot stage remains clearly legible
      const eased = 1 - Math.pow(1 - rawRatio, 1.45)
      let pct = Math.max(0, Math.min(96, Math.round(eased * 100)))

      if (rawRatio >= 1 && (pageReady || elapsed > baseDuration + 400)) {
        pct = 100
      }

      setProgress(pct)

      if (pct >= 100 && !completedRef.current) {
        completedRef.current = true
        exitTimer = window.setTimeout(() => {
          setIsExiting(true)
          unmountTimer = window.setTimeout(() => {
            document.body.style.overflow = prevOverflow
            if (onCompleteRef.current) onCompleteRef.current()
          }, prefersReducedMotion ? 220 : 520)
        }, prefersReducedMotion ? 80 : 220)
        return
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      if (exitTimer) window.clearTimeout(exitTimer)
      if (unmountTimer) window.clearTimeout(unmountTimer)
      window.removeEventListener('load', onLoad)
      document.body.style.overflow = prevOverflow
    }
  }, [prefersReducedMotion])

  const activeStage =
    [...BOOT_STAGES].reverse().find((s) => progress >= s.minPct) ||
    BOOT_STAGES[0]

  // SVG Orbital Gauge Geometry
  const radius = 84
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (circumference * progress) / 100
  const logoSrc = `${import.meta.env.BASE_URL || '/'}logo.png`

  return (
    <div
      className={`ipl-overlay ${isExiting ? 'ipl-overlay--exiting' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading Ultoxy Technologies website: ${progress}%`}
    >
      {/* Ambient Refractive Aurora Orbs + Architectural Dot Matrix */}
      <div className="ipl-ambient" aria-hidden="true">
        <div className="ipl-dot-grid" />
        <div className="ipl-orb ipl-orb--cyan" />
        <div className="ipl-orb ipl-orb--violet" />
        <div className="ipl-orb ipl-orb--pink" />
      </div>

      {/* Main Centered Glass Calibration Pod */}
      <motion.div
        className="ipl-stage-card"
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 16 }}
        animate={
          isExiting
            ? { opacity: 0, scale: 1.04, y: -12 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.48, ease: EASE_OUT_EXPO }}
      >
        {/* Top Executive Brand Badge */}
        <div className="ipl-top-badge">
          <Sparkles size={13} className="ipl-badge-icon" />
          <span>ULTOXY TECHNOLOGIES • STUDIO</span>
        </div>

        {/* Precision Orbital Percentage Gauge */}
        <div className="ipl-gauge-wrap">
          <svg
            className="ipl-gauge-svg"
            viewBox="0 0 210 210"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="iplArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00ffc6" />
                <stop offset="38%" stopColor="#006cff" />
                <stop offset="72%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ff6ec7" />
              </linearGradient>
            </defs>

            {/* Outer dashed calibration ring */}
            <circle
              cx="105"
              cy="105"
              r="98"
              className="ipl-ring-outer"
            />

            {/* Static background track */}
            <circle
              cx="105"
              cy="105"
              r={radius}
              className="ipl-ring-track"
            />

            {/* Counter-rotating inner precision ring */}
            <circle
              cx="105"
              cy="105"
              r="67"
              className="ipl-ring-inner"
            />

            {/* Active gradient percentage arc */}
            <circle
              cx="105"
              cy="105"
              r={radius}
              className="ipl-ring-progress"
              stroke="url(#iplArcGrad)"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 105 105)"
            />
          </svg>

          {/* Center Emblem & Tabular Percentage Counter */}
          <div className="ipl-gauge-center">
            <img
              src={logoSrc}
              alt="Ultoxy Technologies"
              className="ipl-center-logo"
            />
            <div className="ipl-pct-row">
              <span className="ipl-pct-num gradient-text">
                {progress < 10 ? `0${progress}` : progress}
              </span>
              <span className="ipl-pct-symbol">%</span>
            </div>
          </div>
        </div>

        {/* Dynamic Animated Stage Message (always visible, crisp transition between phases) */}
        <div className="ipl-message-box">
          <div key={activeStage.code} className="ipl-message-inner">
            <span className="ipl-stage-code">{activeStage.code}</span>
            <h2 className="ipl-stage-title">{activeStage.headline}</h2>
            <p className="ipl-stage-desc">{activeStage.detail}</p>
          </div>
        </div>

        {/* Precision Linear Bar */}
        <div className="ipl-linear-track" aria-hidden="true">
          <div
            className="ipl-linear-fill"
            style={{ width: `${progress}%` }}
          >
            <span className="ipl-linear-spark" />
          </div>
        </div>

        {/* Subsystem Calibration Checklist */}
        <div className="ipl-subsystems">
          <span className={`ipl-sub-chip ${progress >= 20 ? 'is-ready' : ''}`}>
            <Cpu size={12} />
            <span>UI Architecture</span>
          </span>
          <span className={`ipl-sub-chip ${progress >= 55 ? 'is-ready' : ''}`}>
            <Sparkles size={12} />
            <span>3D WebGL Core</span>
          </span>
          <span className={`ipl-sub-chip ${progress >= 90 ? 'is-ready' : ''}`}>
            {progress >= 90 ? <CheckCircle2 size={12} /> : <ShieldCheck size={12} />}
            <span>Portfolio Sync</span>
          </span>
        </div>
      </motion.div>
    </div>
  )
}
