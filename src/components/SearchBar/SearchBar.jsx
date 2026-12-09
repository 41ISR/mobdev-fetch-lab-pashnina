import './SearchBar.css'

function SearchBar({ onSearchSubmit }) {
  const handleFormSubmit = (event) => {
    event.preventDefault()
    const searchValue = event.target.searchInput.value
    if (searchValue.trim()) {
        onSearchSubmit(searchValue.trim())
      }
  }

  return (
    <form className="search-bar" onSubmit={handleFormSubmit}>
      <span className="search-bar__eyebrow">Найти фильм или сериал</span>
      <div className="search-bar__row">
        <input
          type="text"
          name="searchInput"
          className="search-bar__input"
          placeholder="Например: Joker, Interstellar, Dune…"
        />
        <button type="submit" className="search-bar__button">Искать</button>
      </div>
    </form>
  );
}

export default SearchBar;