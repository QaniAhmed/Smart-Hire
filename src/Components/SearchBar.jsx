function SearchBar({ setSearchWord }) {

  function handleChange(e) {
    setSearchWord(e.target.value);
  }

  return (
    <div className="search-container">

      <input
        type="text"
        placeholder="Search by name, email, skills..."
        onChange={handleChange}
        className="search-input"
      />

      <button className="search-btn">
        Search
      </button>

    </div>
  );
}

export default SearchBar;