import { useState, useCallback } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import InitialPageLoader from './components/InitialPageLoader'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Projects from './pages/Projects'
import AndroidAppDetail from './pages/AndroidAppDetail'
import Blog from './pages/Blog'
import Contact from './pages/Contact'

const INITIAL_LOADER_STORAGE_KEY = 'ultoxy_initial_loader_seen_v1'

function checkFirstVisit() {
  if (typeof window === 'undefined') return false
  try {
    return !window.localStorage.getItem(INITIAL_LOADER_STORAGE_KEY)
  } catch {
    return false
  }
}

function App() {
  const [showInitialLoader, setShowInitialLoader] = useState(() => checkFirstVisit())

  const handleLoaderComplete = useCallback(() => {
    try {
      window.localStorage.setItem(INITIAL_LOADER_STORAGE_KEY, 'seen')
    } catch {
      // Ignore storage quota/privacy restrictions so the loader still dismisses cleanly
    }
    setShowInitialLoader(false)
  }, [])

  return (
    <ThemeProvider>
      <Router basename={import.meta.env.BASE_URL}>
        <div className={`ultoxy-app-surface${showInitialLoader ? ' is-boot-blurred' : ''}`}>
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/android/:slug" element={<AndroidAppDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/insights" element={<Blog />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <Footer />
        </div>
        {showInitialLoader && <InitialPageLoader onComplete={handleLoaderComplete} />}
      </Router>
    </ThemeProvider>
  )
}

export default App
