import SearchBar from '../../components/SearchBar/SearchBar';
import MovieList from '../../components/MovieList/MovieList';
import './HomePage.css';
import { useState } from 'react';

function HomePage() {
  const [query, setQuery] = useState(null)
  return (
    <main className="home-page">
      <div className="container home-page__inner">
        <SearchBar />

        <section className="home-page__section">
          <h2 className="home-page__section-title">Результат поиска</h2>
          <MovieList />
        </section>
      </div>
    </main>
  );
}

export default HomePage;
