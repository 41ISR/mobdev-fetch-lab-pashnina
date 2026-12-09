import { Routes, Route } from 'react-router-dom'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import HomePage from './pages/HomePage/HomePage'
import MovieDetailsPage from './pages/MovieDetailsPage/MovieDetailsPage'
import AboutPage from './pages/AboutPage/AboutPage'

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/movie/:imdbID" element={<MovieDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<div>Страница не найдена 404</div>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App