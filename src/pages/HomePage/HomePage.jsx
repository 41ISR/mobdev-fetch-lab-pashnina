import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../../components/SearchBar/SearchBar';
import MovieList from '../../components/MovieList/MovieList';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import './HomePage.css';

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const urlQuery = searchParams.get('q') || ''

  const [query, setQuery] = useState(urlQuery)
  const [movies, setMovies] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!query.trim()) {
      setMovies([])
      setError(null)
      return
    }

    const fetchMovies = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const apiKey = import.meta.env.VITE_OMDB_API_KEY
        const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${query}`)
        const data = await res.json()

        if (data.Response === "False") {
          setError(data.Error)
          setMovies([])
        } else {
          setMovies(data.Search)
        }
      } catch (err) {
        setError("Не удалось связаться с сервером")
        setMovies([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchMovies()
  }, [query])

  const handleSearchSubmit = (searchQuery) => {
    setQuery(searchQuery)
    setSearchParams({ q: searchQuery })
  }

  return (
    <main className="home-page">
      <div className="container home-page__inner">
        <SearchBar onSearchSubmit={handleSearchSubmit} />

        <section className="home-page__section">
          <h2 className="home-page__section-title">Результат поиска</h2>
          
          {isLoading ? (
            <Loader label="Ищем фильмы..." />
          ) : error ? (
            <ErrorMessage message={error} />
          ) : movies?.length > 0 ? (
            <MovieList movies={movies} />
          ) : query ? (
            <div>Фильмы не были найдены</div>
          ) : (
            <div>Введите название фильма для поиска...</div>
          )}
        </section>
      </div>
    </main>
  );
}

export default HomePage;