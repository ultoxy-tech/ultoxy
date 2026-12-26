import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  ArrowDown,
  Smartphone,
  QrCode,
  BarChart3,
  Wallet,
  Bell,
  Wifi,
  Lock,
  MapPin,
  CheckCircle2,
  Zap,
  Layers,
  Shield,
  Clock,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Sparkles,
  PhoneCall,
} from 'lucide-react'
import SEO from '../components/SEO'
import {
  androidApplications,
  getAndroidAppBySlug,
  getAdjacentAndroidApps,
} from '../data/androidAppsData'
import './AndroidAppDetail.css'

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1]

const HERO_SLIDE_VARIANTS = {
  enter: (direction) => ({
    x: direction >= 0 ? '92%' : '-92%',
    scale: 0.9,
    rotateY: direction >= 0 ? 18 : -18,
    opacity: 0.35,
  }),
  center: {
    x: 0,
    scale: 1,
    rotateY: 0,
    opacity: 1,
    transition: {
      x: { type: 'spring', stiffness: 360, damping: 32, mass: 0.85 },
      rotateY: { duration: 0.42, ease: EASE_OUT_EXPO },
      scale: { duration: 0.38, ease: EASE_OUT_EXPO },
      opacity: { duration: 0.24 },
    },
  },
  exit: (direction) => ({
    x: direction >= 0 ? '-60%' : '60%',
    scale: 0.88,
    rotateY: direction >= 0 ? -16 : 16,
    opacity: 0,
    transition: {
      x: { type: 'spring', stiffness: 340, damping: 32 },
      opacity: { duration: 0.2 },
    },
  }),
}

const LIGHTBOX_SLIDE_VARIANTS = {
  enter: (direction) => ({
    x: direction >= 0 ? 185 : -185,
    scale: 0.78,
    rotateY: direction >= 0 ? 28 : -28,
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
      x: { type: 'spring', stiffness: 340, damping: 30, mass: 0.82 },
      scale: { type: 'spring', stiffness: 320, damping: 28 },
      rotateY: { duration: 0.48, ease: EASE_OUT_EXPO },
      opacity: { duration: 0.26 },
      filter: { duration: 0.26 },
    },
  },
  exit: (direction) => ({
    x: direction >= 0 ? -185 : 185,
    scale: 0.78,
    rotateY: direction >= 0 ? -28 : 28,
    opacity: 0,
    filter: 'blur(4px)',
    transition: {
      x: { type: 'spring', stiffness: 320, damping: 32 },
      scale: { duration: 0.24 },
      opacity: { duration: 0.22 },
      filter: { duration: 0.2 },
    },
  }),
}

const LIGHTBOX_CAPTION_VARIANTS = {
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

const FEATURE_ICON_MAP = {
  qr: QrCode,
  barChart: BarChart3,
  wallet: Wallet,
  bell: Bell,
  wifi: Wifi,
  lock: Lock,
  mapPin: MapPin,
  check: CheckCircle2,
  zap: Zap,
  layers: Layers,
  shield: Shield,
  clock: Clock,
  cpu: Cpu,
  phone: PhoneCall,
}

export default function AndroidAppDetail() {
  const { slug } = useParams()
  const app = getAndroidAppBySlug(slug)
  const { prev, next } = getAdjacentAndroidApps(slug)

  if (!app) {
    return (
      <div className="aad-page-wrapper" style={{ padding: '6rem 1rem', textAlign: 'center' }}>
        <SEO
          title="Android App Not Found | Ultoxy Technologies"
          description="Explore custom Android applications built by Ultoxy Technologies."
        />
        <div className="container" style={{ maxWidth: '560px' }}>
          <span className="aad-cat-pill" style={{ marginBottom: '1rem' }}>
            <Smartphone size={13} />
            <span>ANDROID SHOWCASE</span>
          </span>
          <h1 className="aad-app-title" style={{ fontSize: '2rem' }}>
            Android Application Not Found
          </h1>
          <p className="aad-app-overview" style={{ margin: '0 auto 1.75rem' }}>
            The requested Android application showcase does not exist or may have been moved.
          </p>
          <Link to="/projects#android-applications" className="aad-btn-primary">
            <ArrowLeft size={16} />
            <span>Back to Android Apps</span>
          </Link>
        </div>
      </div>
    )
  }

  return <AndroidAppDetailView key={app.slug} app={app} prev={prev} next={next} />
}

function AndroidAppDetailView({ app, prev, next }) {
  const prefersReducedMotion = useReducedMotion()
  const [[activeHeroShotIdx, heroDirection], setHeroShotState] = useState([0, 1])
  const [[lightboxIdx, lightboxDirection], setLightboxState] = useState([
    null,
    1,
  ])

  const totalShots = app.screenshots.length

  const selectHeroShot = (nextIdx) => {
    if (nextIdx === activeHeroShotIdx) return
    const dir = nextIdx > activeHeroShotIdx ? 1 : -1
    setHeroShotState([nextIdx, dir])
  }

  const openLightbox = (idx) => {
    setLightboxState([idx, 1])
  }

  const closeLightbox = () => {
    setLightboxState([null, 1])
  }

  const stepLightbox = (delta) => {
    setLightboxState(([prevIdx]) => {
      if (prevIdx === null) return [null, 1]
      const nextIdx = (prevIdx + delta + totalShots) % totalShots
      return [nextIdx, delta >= 0 ? 1 : -1]
    })
  }

  const jumpLightbox = (targetIdx) => {
    setLightboxState(([prevIdx]) => {
      if (prevIdx === null || targetIdx === prevIdx) return [targetIdx, 1]
      return [targetIdx, targetIdx > prevIdx ? 1 : -1]
    })
  }

  // Scroll cleanly to top when opening or switching between Android apps
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [app.slug])

  // Keyboard support and body scroll lock for screenshot lightbox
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
          prevIdx === null ? [null, 1] : [(prevIdx + 1) % totalShots, 1]
        )
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setLightboxState(([prevIdx]) =>
          prevIdx === null
            ? [null, -1]
            : [(prevIdx - 1 + totalShots) % totalShots, -1]
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightboxIdx, totalShots])

  const activeHeroShot = app.screenshots[activeHeroShotIdx] || app.screenshots[0]
  const lightboxShot =
    lightboxIdx !== null ? app.screenshots[lightboxIdx] : null
  const showFlanks = lightboxIdx !== null && totalShots >= 3
  const prevShotIdx =
    lightboxIdx !== null ? (lightboxIdx - 1 + totalShots) % totalShots : 0
  const nextShotIdx =
    lightboxIdx !== null ? (lightboxIdx + 1) % totalShots : 0
  const prevShot = showFlanks ? app.screenshots[prevShotIdx] : null
  const nextShot = showFlanks ? app.screenshots[nextShotIdx] : null

  return (
    <div className={`aad-page-wrapper aad-theme-${app.accentTheme || 'blue'}`}>
      <SEO
        title={`${app.name} | Android App Showcase | Ultoxy Technologies`}
        description={`${app.tagline} View screenshots and key features built by Ultoxy Technologies.`}
      />

      {/* ===================================================================
          1. TOP BREADCRUMB & QUICK APP SWITCHER
          =================================================================== */}
      <div className="aad-topbar">
        <div className="container">
          <div className="aad-topbar-inner">
            <Link to="/projects#android-applications" className="aad-back-link">
              <ArrowLeft size={15} />
              <span>All Projects / Android Apps</span>
            </Link>

            {androidApplications.length > 1 && (
              <nav className="aad-switcher-strip" aria-label="Switch Android app showcase">
                {androidApplications.map((item) => (
                  <Link
                    key={item.id}
                    to={`/projects/android/${item.slug}`}
                    className={`aad-switcher-pill ${
                      item.slug === app.slug ? 'is-active' : ''
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            )}
          </div>
        </div>
      </div>

      {/* ===================================================================
          2. HERO OVERVIEW & FEATURED PHONE FRAME
          =================================================================== */}
      <section className="aad-hero-section">
        <div className="aad-dot-canvas" aria-hidden="true" />
        <div className="container aad-hero-container">
          <div className="aad-hero-grid">
            {/* Left Overview */}
            <motion.div
              key={`${app.slug}-left`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            >
              <div className="aad-badges-row">
                <span className="aad-cat-pill">
                  <Smartphone size={13} />
                  <span>{app.category}</span>
                </span>
                <span className="aad-sample-pill">
                  <Sparkles size={12} />
                  <span>{app.statusBadge || app.platform}</span>
                </span>
              </div>

              <h1 className="aad-app-title">{app.name}</h1>
              <p className="aad-app-tagline">{app.tagline}</p>
              <p className="aad-app-overview">{app.overview}</p>

              {/* Compact Spec Strip */}
              <div className="aad-specs-strip">
                <div>
                  <span className="aad-spec-label">Platform</span>
                  <span className="aad-spec-val">{app.platform}</span>
                </div>
                <div>
                  <span className="aad-spec-label">Screenshots</span>
                  <span className="aad-spec-val">
                    {app.screenshots.length} UI Screens
                  </span>
                </div>
                <div>
                  <span className="aad-spec-label">Core Capabilities</span>
                  <span className="aad-spec-val">
                    {app.features.length} Key Features
                  </span>
                </div>
              </div>

              {/* Tech Stack Tags */}
              <div className="aad-tech-row">
                {app.techStack.map((tech) => (
                  <span key={tech} className="aad-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="aad-cta-group">
                <a href="#app-screenshots" className="aad-btn-primary">
                  <span>View App Screenshots</span>
                  <ArrowDown size={16} />
                </a>
                <Link
                  to={`/contact?project=${encodeURIComponent(app.name)}`}
                  className="aad-btn-secondary"
                >
                  <span>Build a Similar App</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>

            {/* Right Interactive Android Device Showcase */}
            <motion.div
              key={`${app.slug}-device`}
              className="aad-hero-device-stage"
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
            >
              <div className="aad-featured-phone-frame">
                <div className="aad-phone-notch" aria-hidden="true" />
                <div
                  className="aad-featured-screen-window"
                  role="button"
                  tabIndex={0}
                  onClick={() => openLightbox(activeHeroShotIdx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      openLightbox(activeHeroShotIdx)
                    }
                  }}
                  aria-label={`Open full screen preview of ${activeHeroShot.title}`}
                >
                  <AnimatePresence
                    initial={false}
                    custom={heroDirection}
                    mode="popLayout"
                  >
                    <motion.div
                      key={activeHeroShot.id}
                      custom={heroDirection}
                      variants={HERO_SLIDE_VARIANTS}
                      initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
                      animate={
                        prefersReducedMotion ? { opacity: 1 } : 'center'
                      }
                      exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                      className="aad-featured-screen-slide"
                    >
                      <img
                        src={activeHeroShot.image}
                        alt={`${app.name} - ${activeHeroShot.title}`}
                        className="aad-featured-screen-img"
                        draggable={false}
                      />
                      <span
                        className="aad-lb-sheen-sweep"
                        aria-hidden="true"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <span className="aad-screen-expand-pill">
                    <Maximize2 size={11} />
                    <span>Tap to Zoom</span>
                  </span>
                </div>
              </div>

              {/* Quick Screen Selector Pills */}
              <div className="aad-hero-screen-switcher">
                {app.screenshots.map((shot, idx) => {
                  const isActive = idx === activeHeroShotIdx
                  return (
                    <button
                      key={shot.id}
                      type="button"
                      className={`aad-screen-dot-btn ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => selectHeroShot(idx)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aadHeroActiveDot"
                          className="aad-screen-dot-bg"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="aad-screen-dot-label">
                        0{idx + 1} • {shot.title}
                      </span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          3. INTERACTIVE ANDROID SCREENSHOTS SHOWCASE
          =================================================================== */}
      <section className="aad-screenshots-section" id="app-screenshots">
        <div className="container">
          <div className="aad-section-head">
            <div>
              <span className="aad-section-kicker">APPLICATION UI GALLERY</span>
              <h2 className="aad-section-title">Android App Screenshots</h2>
            </div>
            <p className="aad-section-sub">
              Click any mobile screen to inspect it in full-screen preview mode.
            </p>
          </div>

          <div
            className={`aad-screenshots-grid ${
              app.screenshots.length === 6 ? 'aad-screenshots-grid--six' : ''
            }`}
          >
            {app.screenshots.map((shot, idx) => (
              <motion.div
                key={shot.id}
                className="aad-shot-card"
                role="button"
                tabIndex={0}
                onClick={() => openLightbox(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openLightbox(idx)
                  }
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
              >
                <div className="aad-shot-phone-bezel">
                  <div className="aad-shot-img-wrap">
                    <img
                      src={shot.image}
                      alt={`${app.name} ${shot.title}`}
                      className="aad-shot-img"
                      loading="lazy"
                    />
                    <span className="aad-shot-hover-chip">
                      <Maximize2 size={11} />
                      <span>Preview Screen</span>
                    </span>
                  </div>
                </div>

                <span className="aad-shot-index">SCREEN 0{idx + 1}</span>
                <h3 className="aad-shot-title">{shot.title}</h3>
                <p className="aad-shot-caption">{shot.caption}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================
          4. CONCISE KEY FEATURES SECTION (SCANNABLE, NOT LENGTHY)
          =================================================================== */}
      <section className="aad-features-section" id="app-features">
        <div className="container">
          <div className="aad-section-head">
            <div>
              <span className="aad-section-kicker">CONCISE CAPABILITIES</span>
              <h2 className="aad-section-title">Key Application Features</h2>
            </div>
            <p className="aad-section-sub">
              Core capabilities engineered specifically for {app.name}.
            </p>
          </div>

          <div className="aad-features-grid">
            {app.features.map((feat, idx) => {
              const IconComp = FEATURE_ICON_MAP[feat.icon] || CheckCircle2
              return (
                <motion.div
                  key={feat.title}
                  className="aad-feature-card"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.05,
                    ease: EASE_OUT_EXPO,
                  }}
                >
                  <div className="aad-feature-icon-box">
                    <IconComp size={18} />
                  </div>
                  <div>
                    <h3 className="aad-feature-title">{feat.title}</h3>
                    <p className="aad-feature-detail">{feat.detail}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================
          5. PREV / NEXT ANDROID APP NAVIGATION
          =================================================================== */}
      <section className="aad-footer-nav-section">
        <div className="container">
          {(prev || next) && (
            <div className="aad-adj-grid">
              {prev && (
                <Link to={`/projects/android/${prev.slug}`} className="aad-adj-card">
                  <div>
                    <span className="aad-adj-dir">← Previous Android App</span>
                    <strong className="aad-adj-name">{prev.name}</strong>
                    <span className="aad-adj-cat">{prev.category}</span>
                  </div>
                  <ChevronLeft size={20} style={{ color: '#64748b' }} />
                </Link>
              )}

              {next && (
                <Link
                  to={`/projects/android/${next.slug}`}
                  className="aad-adj-card"
                  style={{ textAlign: 'right' }}
                >
                  <ChevronRight size={20} style={{ color: '#64748b' }} />
                  <div>
                    <span className="aad-adj-dir">Next Android App →</span>
                    <strong className="aad-adj-name">{next.name}</strong>
                    <span className="aad-adj-cat">{next.category}</span>
                  </div>
                </Link>
              )}
            </div>
          )}

          <div style={{ textAlign: 'center' }}>
            <Link to="/projects#android-applications" className="aad-btn-secondary">
              <ArrowLeft size={15} />
              <span>Return to Projects Page</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================
          LIGHTBOX VIEWER FOR FULL-SCREEN SCREENSHOT INSPECTION
          =================================================================== */}
      <AnimatePresence>
        {lightboxShot && (
          <motion.div
            className="aad-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="aad-lightbox-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={`${app.name} - ${lightboxShot.title}`}
              initial={{ scale: 0.92, opacity: 0, y: 22 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aad-lb-ambient-orb" aria-hidden="true" />

              {/* Top Header Row */}
              <div className="aad-lb-topbar">
                <div className="aad-lb-header-meta">
                  <span className="aad-shot-index aad-lb-index-pill">
                    <span className="aad-lb-live-dot" aria-hidden="true" />
                    {app.name} • SCREEN 0{lightboxIdx + 1} / 0{totalShots}
                  </span>
                  <span className="aad-lb-hint">Swipe, Click Sides, or ← →</span>
                </div>

                <button
                  type="button"
                  className="aad-lightbox-close"
                  onClick={closeLightbox}
                  aria-label="Close screenshot preview"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Segmented Slide Progress Rail */}
              <div
                className="aad-lb-progress-rail"
                role="tablist"
                aria-label="Screenshot slide progress"
              >
                {app.screenshots.map((shot, idx) => (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === lightboxIdx}
                    aria-label={`Jump to screen ${idx + 1}: ${shot.title}`}
                    className={`aad-lb-progress-seg ${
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

              {/* 3D Perspective Coverflow Slider Stage */}
              <div className="aad-lightbox-stage">
                <button
                  type="button"
                  className="aad-lb-arrow aad-lb-arrow--prev"
                  onClick={() => stepLightbox(-1)}
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={19} />
                </button>

                {prevShot && (
                  <motion.button
                    key={`ghost-prev-${prevShot.id}`}
                    type="button"
                    className="aad-lb-ghost-card is-prev"
                    onClick={() => stepLightbox(-1)}
                    aria-label={`Previous: ${prevShot.title}`}
                    initial={{ opacity: 0, x: -24, rotateY: 28, scale: 0.78 }}
                    animate={{ opacity: 0.68, x: 0, rotateY: 22, scale: 0.84 }}
                    whileHover={{ opacity: 0.94, scale: 0.88, rotateY: 14, x: -4 }}
                    transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                  >
                    <div className="aad-lb-ghost-frame">
                      <img
                        src={prevShot.image}
                        alt=""
                        draggable={false}
                      />
                    </div>
                    <span className="aad-lb-ghost-tag">
                      0{prevShotIdx + 1} • PREV
                    </span>
                  </motion.button>
                )}

                <div className="aad-lb-phone-stage">
                  <motion.div
                    className="aad-lb-phone"
                    drag={prefersReducedMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.28}
                    whileDrag={{ scale: 0.98 }}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -55 || info.velocity.x < -380) {
                        stepLightbox(1)
                      } else if (info.offset.x > 55 || info.velocity.x > 380) {
                        stepLightbox(-1)
                      }
                    }}
                  >
                    <div className="aad-lb-phone-notch" aria-hidden="true" />
                    <div className="aad-lb-phone-viewport">
                      <AnimatePresence
                        initial={false}
                        custom={lightboxDirection}
                        mode="popLayout"
                      >
                        <motion.div
                          key={lightboxShot.id}
                          custom={lightboxDirection}
                          variants={LIGHTBOX_SLIDE_VARIANTS}
                          initial={
                            prefersReducedMotion ? { opacity: 0 } : 'enter'
                          }
                          animate={
                            prefersReducedMotion ? { opacity: 1 } : 'center'
                          }
                          exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
                          className="aad-lb-screen-slide"
                        >
                          <img
                            src={lightboxShot.image}
                            alt={`${app.name} - ${lightboxShot.title}`}
                            draggable={false}
                          />
                          <motion.span
                            key={`sheen-${lightboxShot.id}`}
                            className="aad-lb-sheen-sweep"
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

                {nextShot && (
                  <motion.button
                    key={`ghost-next-${nextShot.id}`}
                    type="button"
                    className="aad-lb-ghost-card is-next"
                    onClick={() => stepLightbox(1)}
                    aria-label={`Next: ${nextShot.title}`}
                    initial={{ opacity: 0, x: 24, rotateY: -28, scale: 0.78 }}
                    animate={{ opacity: 0.68, x: 0, rotateY: -22, scale: 0.84 }}
                    whileHover={{ opacity: 0.94, scale: 0.88, rotateY: -14, x: 4 }}
                    transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                  >
                    <div className="aad-lb-ghost-frame">
                      <img
                        src={nextShot.image}
                        alt=""
                        draggable={false}
                      />
                    </div>
                    <span className="aad-lb-ghost-tag">
                      0{nextShotIdx + 1} • NEXT
                    </span>
                  </motion.button>
                )}

                <button
                  type="button"
                  className="aad-lb-arrow aad-lb-arrow--next"
                  onClick={() => stepLightbox(1)}
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={19} />
                </button>
              </div>

              {/* Animated Title & Caption */}
              <div className="aad-lb-meta">
                <AnimatePresence
                  initial={false}
                  custom={lightboxDirection}
                  mode="wait"
                >
                  <motion.div
                    key={lightboxShot.id}
                    custom={lightboxDirection}
                    variants={LIGHTBOX_CAPTION_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="aad-lb-caption-block"
                  >
                    <h3 className="aad-shot-title">{lightboxShot.title}</h3>
                    <p className="aad-shot-caption">{lightboxShot.caption}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Miniature Filmstrip Thumbnail Rail */}
              <div
                className="aad-lb-thumb-rail"
                aria-label="All screenshots thumbnails"
              >
                {app.screenshots.map((shot, idx) => {
                  const isActive = idx === lightboxIdx
                  return (
                    <motion.button
                      key={shot.id}
                      type="button"
                      className={`aad-lb-thumb-btn ${
                        isActive ? 'is-active' : ''
                      }`}
                      onClick={() => jumpLightbox(idx)}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.94 }}
                      aria-label={`View screen ${idx + 1}: ${shot.title}`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="aadLbThumbRing"
                          className="aad-lb-thumb-ring"
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 32,
                          }}
                        />
                      )}
                      <span className="aad-lb-thumb-frame">
                        <img src={shot.image} alt="" draggable={false} />
                      </span>
                      <span className="aad-lb-thumb-num">0{idx + 1}</span>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
