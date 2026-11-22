import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import MovieDetails from '../../components/MovieDetails/MovieDetails';
import './MovieDetailsPage.css';

function MovieDetailsPage() {
  const { imdbID } = useParams()
  const [movie, setMovie] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!imdbID) return

    const fetchMovie = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const apiKey = import.meta.env.VITE_OMDB_API_KEY
        const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&i=${imdbID}`)
        const data = await res.json()

        if (data.Response === "False") {
          setError(data.Error)
        } else {
          setMovie(data)
        }
      } catch (err) {
        setError("Не удалось связаться с сервером")
      } finally {
        setIsLoading(false)
      }
    };

    fetchMovie()
  }, [imdbID])

  return (
    <main className="movie-details-page">
      <div className="container">

        {isLoading && <p>Загрузка...</p>}
        {error && <p className="error">{error}</p>}
        
        {!isLoading && !error && movie && (
          <MovieDetails movie={movie} />
        )}

      </div>
    </main>
  );
}

export default MovieDetailsPage;