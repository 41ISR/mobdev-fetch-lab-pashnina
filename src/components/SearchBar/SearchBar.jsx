import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

function SearchBar() {
    const [searchParams] = useSearchParams()
    const queryParam = searchParams.get("q") || "" 
    const [query, setQuery] = useState(queryParam)
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        if (e.target.query.value.trim().length === 0) return
        navigate("/search?q=" + encodeURIComponent(e.target.query.value))
    }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <span className="search-bar__eyebrow">Найти фильм или сериал</span>
      <div className="search-bar__row">
        <input
          value={query}
          onChange={(e)=> setQuery(e.target.value)}
          id="searchInput"
          name="query"
          type="text"
          className="search-bar__input"
          placeholder="Например: Joker, Interstellar, Dune…"
        />
        <button type="button" className="search-bar__button">Искать</button>
      </div>
    </form>
  );
}

export default SearchBar;
