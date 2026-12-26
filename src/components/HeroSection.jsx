import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Sparkles,
  Globe,
  Smartphone,
  Database,
  TrendingUp,
  SearchCheck,
  Layers,
  Code2,
  Activity,
  Award,
  Move3d,
  ArrowDown,
} from 'lucide-react'
import './HeroSection.css'

const rotatingHeadlineWords = [
  'Ultoxy Innovation.',
  'Scalable Web Apps.',
  'Flutter Mobile Apps.',
  'Custom ERP Systems.',
  'Digital Growth.',
]

const heroShowcaseModules = [
  {
    id: 'website-development',
    shortLabel: 'Web Apps',
    title: 'Next-Gen Web Engineering',
    subtitle: 'React 19 • Django REST • Cloud Portals',
    metricValue: '99.4%',
    metricLabel: 'Core Web Vitals Score',
    icon: Globe,
  },
  {
    id: 'mobile-app-development',
    shortLabel: 'Mobile Apps',
    title: 'iOS & Android Ecosystems',
    subtitle: 'Flutter • Native Performance • Cloud Sync',
    metricValue: '60 FPS',
    metricLabel: 'Native Smoothness',
    icon: Smartphone,
  },
  {
    id: 'desktop-software-erp',
    shortLabel: 'Custom ERP',
    title: 'Enterprise ERP & Automation',
    subtitle: 'Real Estate • Transport • Institute & Exam ERP',
    metricValue: '+300%',
    metricLabel: 'Workflow Speedup',
    icon: Database,
  },
  {
    id: 'digital-marketing',
    shortLabel: 'Digital Growth',
    title: 'Performance Growth Engine',
    subtitle: 'Google Ads • Social Campaigns • CRO Funnels',
    metricValue: '4.8x',
    metricLabel: 'Target Campaign ROI',
    icon: TrendingUp,
  },
  {
    id: 'seo-optimization',
    shortLabel: 'Technical SEO',
    title: 'Search Ranking Dominance',
    subtitle: 'Technical Audits • Schema Architecture • Organic ROI',
    metricValue: 'Top 1%',
    metricLabel: 'Search Architecture',
    icon: SearchCheck,
  },
]

const heroQuickStats = [
  { value: '17+', label: 'Live Client Systems', icon: Layers },
  { value: '5', label: 'Core Tech Practices', icon: Code2 },
  { value: '99%', label: 'Performance Standard', icon: Activity },
  { value: '100%', label: 'Client Satisfaction', icon: Award },
]

export default function HeroSection({
  heroAnchorRef,
  activeCapabilityIdx,
  onSelectCapability,
  stagePointerHandlers,
  currentAct = 0,
}) {
  const [wordIndex, setWordIndex] = useState(0)
  const [localModuleIdx, setLocalModuleIdx] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const activeModuleIndex =
    typeof activeCapabilityIdx === 'number' ? activeCapabilityIdx : localModuleIdx

  const selectModule = (idx) => {
    if (onSelectCapability) onSelectCapability(idx)
    else setLocalModuleIdx(idx)
  }

  // Cycle headline gradient phrase
  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingHeadlineWords.length)
    }, 3400)
    return () => clearInterval(timer)
  }, [])

  // Auto-cycle interactive 3D showcase module unless hovered/selected
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      const next = (activeModuleIndex + 1) % heroShowcaseModules.length
      if (onSelectCapability) onSelectCapability(next)
      else setLocalModuleIdx(next)
    }, 4200)
    return () => clearInterval(timer)
  }, [isPaused, activeModuleIndex, onSelectCapability])

  const activeModule = heroShowcaseModules[activeModuleIndex]
  const ActiveIcon = activeModule.icon

  return (
    <section className="hero" aria-label="Ultoxy Technologies Introduction">
      {/* ==================== ANIMATED MULTI-COLOR AURORA MESH BACKGROUND ==================== */}
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__aurora-orb hero__aurora-orb--cyan" />
        <div className="hero__aurora-orb hero__aurora-orb--violet" />
        <div className="hero__aurora-orb hero__aurora-orb--rose" />
        <div className="hero__aurora-orb hero__aurora-orb--amber" />
        <div className="hero__grid-overlay" />
      </div>

      <div className="container hero__container">
        <div className="hero__main-grid">
          {/* ==================== LEFT STAGE: UNCROWDED CREATIVE TYPOGRAPHY & ACTIONS ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="hero__copy-col"
          >
            {/* Animated Multi-Color Eyebrow Pill */}
            <div className="hero__eyebrow-pill">
              <span className="hero__eyebrow-glow" aria-hidden="true" />
              <span className="hero__eyebrow-icon">
                <Sparkles size={14} strokeWidth={2.3} />
              </span>
              <span className="hero__eyebrow-text">
                Next-Gen Software &amp; Digital Engineering
              </span>
            </div>

            {/* Monumental Uncrowded Display Headline with Fixed-Height Rotator */}
            <h1 className="hero__headline">
              <span className="hero__headline-static">
                Elevate Everything With
              </span>
              <span className="hero__headline-rotator-slot">
                <span className="hero__headline-sizer" aria-hidden="true">
                  Flutter Mobile Apps.
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingHeadlineWords[wordIndex]}
                    initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
                    animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="hero__gradient-word"
                  >
                    {rotatingHeadlineWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            {/* Concise Lead Paragraph */}
            <p className="hero__subtitle">
              We craft ultra-fast web applications, Flutter mobile apps, custom ERP
              software, and high-ROI digital growth engines engineered as living 3D digital systems.
            </p>

            {/* Interactive Capability Selector Pills (Synced Live with 3D Laptop & Phone) */}
            <div
              className="hero__practice-pills"
              role="tablist"
              aria-label="Preview Ultoxy Core Capabilities"
            >
              {heroShowcaseModules.map((mod, idx) => {
                const IconComp = mod.icon
                const isSelected = idx === activeModuleIndex
                return (
                  <button
                    key={mod.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`hero__practice-pill ${
                      isSelected ? 'hero__practice-pill--active' : ''
                    }`}
                    onClick={() => {
                      selectModule(idx)
                      setIsPaused(true)
                    }}
                    onMouseEnter={() => {
                      selectModule(idx)
                      setIsPaused(true)
                    }}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    <IconComp size={15} strokeWidth={2.2} className="hero__practice-icon" />
                    <span className="hero__practice-label">{mod.shortLabel}</span>
                  </button>
                )
              })}
            </div>

            {/* Primary & Secondary CTA Cluster */}
            <div className="hero__cta-group">
              <Link to="/contact" className="hero__btn-primary">
                <span className="hero__btn-shimmer" aria-hidden="true" />
                <span>Start Your Project</span>
                <span className="hero__btn-icon" aria-hidden="true">
                  <ArrowUpRight size={18} strokeWidth={2.5} />
                </span>
              </Link>

              <Link to="/projects" className="hero__btn-secondary">
                <span className="hero__btn-live-dot" aria-hidden="true" />
                <span>Explore 17+ Live Systems</span>
                <ArrowUpRight size={16} strokeWidth={2.2} className="hero__btn-sec-arrow" />
              </Link>
            </div>
          </motion.div>

          {/* ==================== RIGHT STAGE: INTERACTIVE SCULPTURAL 3D STAGE ANCHOR ==================== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="hero__visual-col"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="hero__spatial-stage">
              {/* Top Minimal Telemetry Pill */}
              <div className="hero__spatial-topbar">
                <span className="hero__spatial-badge">
                  <span className="hero__deck-status-pulse" />
                  <span>ACT 0{currentAct + 1} / 03 • INTERACTIVE 3D STAGE</span>
                </span>
                <span className="hero__spatial-drag-hint">
                  <Move3d size={13} />
                  <span>Hover / Drag 3D</span>
                </span>
              </div>

              {/* Transparent Open-Air 3D Tracking Volume (WebGL Laptop + Phone + Core float here) */}
              <div
                id="hero-3d-anchor"
                ref={heroAnchorRef}
                className="hero__3d-anchor"
                {...(stagePointerHandlers || {})}
              >
                {/* Perspective Orbital Pedestal Ring & Soft Lighting Underneath 3D Objects */}
                <div className="hero__stage-halo" aria-hidden="true" />
                <div className="hero__orbital-pedestal" aria-hidden="true">
                  <span className="hero__pedestal-ring hero__pedestal-ring--outer" />
                  <span className="hero__pedestal-ring hero__pedestal-ring--inner" />
                </div>
              </div>

              {/* Compact Bottom Live Module Telemetry Strip + Scroll Transform Cue */}
              <div className="hero__spatial-dock">
                <div className="hero__spatial-module">
                  <span className="hero__spatial-mod-icon">
                    <ActiveIcon size={18} strokeWidth={2.3} />
                  </span>
                  <div className="hero__spatial-mod-text">
                    <strong>{activeModule.title}</strong>
                    <span>{activeModule.subtitle}</span>
                  </div>
                </div>

                <div className="hero__spatial-right">
                  <div className="hero__spatial-kpi">
                    <strong className="gradient-text">{activeModule.metricValue}</strong>
                    <span>{activeModule.metricLabel}</span>
                  </div>

                  <div className="hero__deck-dots-nav" role="tablist" aria-label="Slide selector">
                    {heroShowcaseModules.map((mod, idx) => (
                      <button
                        key={mod.id}
                        type="button"
                        aria-label={`Show ${mod.title}`}
                        className={`hero__deck-nav-dot ${
                          idx === activeModuleIndex ? 'hero__deck-nav-dot--active' : ''
                        }`}
                        onClick={() => {
                          selectModule(idx)
                          setIsPaused(true)
                        }}
                      />
                    ))}
                  </div>

                  <a
                    href="#about-ultoxy"
                    className="hero__scroll-morph-pill"
                    aria-label="Scroll down to transform 3D scene"
                  >
                    <span>Scroll Morph</span>
                    <ArrowDown size={13} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ==================== BOTTOM UNCROWDED METRICS RIBBON ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="hero__metrics-bar"
        >
          {heroQuickStats.map((stat) => {
            const StatIcon = stat.icon
            return (
              <div key={stat.label} className="hero__metric-item">
                <div className="hero__metric-icon">
                  <StatIcon size={18} strokeWidth={2.1} />
                </div>
                <div className="hero__metric-info">
                  <span className="hero__metric-number gradient-text">{stat.value}</span>
                  <span className="hero__metric-text">{stat.label}</span>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
