import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const HomePage = lazy(() => import('./pages/HomePage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const CoursesPage = lazy(() => import('./pages/CoursesPage'))
const NewsPage = lazy(() => import('./pages/NewsPage'))
const RegisterPage = lazy(() => import('./pages/RegisterPage'))
const TeachersPage = lazy(() => import('./pages/TeachersPage'))

function Loading() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
      <div style={{ color: 'var(--gold)', fontSize: '1.2rem', fontWeight: 700 }}>بارگذاری...</div>
    </div>
  )
}

function App() {
  return (
    <div className="app">
      <Navbar />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/teachers" element={<TeachersPage />} />
        </Routes>
      </Suspense>
      <Footer />
    </div>
  )
}

export default App
