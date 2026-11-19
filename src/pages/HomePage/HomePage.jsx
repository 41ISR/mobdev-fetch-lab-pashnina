import SearchBar from '../../components/SearchBar/SearchBar';
import MovieList from '../../components/MovieList/MovieList';
import Loader from '../../components/Loader/Loader';
import './HomePage.css';
import { useState } from 'react';

function HomePage() {
  const [query, setQuery] = useState(undefined)
  // const queryParam = searchParams.get("q") || "" 
  const [isLoading, setIsLoading] = useState(false)
  const [error, setIsError] = useState(null)

  useEffect(() => {
        const load = async () => {
            setIsError(null)
            setIsLoading(true)

            try{
                const res = await fetch('https://www.omdbapi.com/?apikey={apiKey}&s='+ query)
                if (!res.Response === "False") {
                    const error = await res.json()
                    throw new Error(error.detail[0].msg)
                }
                const data = await res.json()
                setQuery(data)
            }catch(error){
                console.error(error)
                setIsError(error.message ?? "что-то пошло не так, наверное")
            }finally{
                setIsLoading(false)
            }
        }
        load()
    })
  return (
    <main className="home-page">
      <div className="container home-page__inner">
        <SearchBar />

        <section className="home-page__section">
          <h2 className="home-page__section-title">Результат поиска</h2>
          {isLoading && <Loader />}
            {!isLoading && error && <div className="error">{error}</div>}
            {!isLoading && !error && query?.docs.length > 0 &&
            <MovieList {...el} imdbID={el.key} key={i} />}
            {!isLoading && !error && query?.docs.length === 0 && 
                (<div>Фильмы не были найдены</div>)}
        </section>
      </div>
    </main>
  );
}

export default HomePage;
