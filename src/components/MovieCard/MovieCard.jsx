import { useState } from 'react';
import { Link } from 'react-router-dom';
import LikeButton from '../LikeButton/LikeButton';
import './MovieCard.css';

const MovieCard = ({ Title, Year, Poster, Type, imdbID }) => {
  const [hasError, setHasError] = useState(false)
  const isValidPoster = Poster && Poster !== 'N/A' && !hasError

  return (
    <article className="movie-card">
      <Link 
        to={`/movie/${imdbID}`} 
        className="movie-card__poster-button" 
        aria-label={`Открыть страницу фильма «${Title}»`}
      >
        {isValidPoster ? (
          <img
            className="movie-card__poster"
            src={Poster}
            alt=""
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="movie-card__poster movie-card__poster--placeholder">
            <span>Постер<br/>отсутствует</span>
          </div>
        )}
        
        <span className="movie-card__type">{Type === 'movie' ? 'Фильм' : 'Сериал'}</span>
      </Link>

      <div className="movie-card__like">
        <LikeButton />
      </div>

      <div className="movie-card__info">
        <h3 className="movie-card__title" title={Title}>{Title}</h3>
        <p className="movie-card__year">{Year}</p>
      </div>
    </article>
  );
}

export default MovieCard;