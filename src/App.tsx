import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import Home from './pages/Home'
import ProjectsGallery from './pages/ProjectsGallery'

export default function App() {
  useRevealOnScroll()

  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects-gallery" element={<ProjectsGallery />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  )
}

