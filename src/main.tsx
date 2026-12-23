import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import { BrowserRouter } from 'react-router'
import App from './App'
import { MusicProvider } from './components/music/MusicProvider'
import './styles/index.css'

// reducedMotion="user": mengikuti pengaturan "kurangi gerakan" di perangkat.
// Animasi transform dan layout dimatikan; fade opasitas tetap berjalan.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <MusicProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </MusicProvider>
    </MotionConfig>
  </StrictMode>,
)
