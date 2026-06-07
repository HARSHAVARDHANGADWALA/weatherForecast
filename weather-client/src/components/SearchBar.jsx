import { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import { fetchSuggestions } from "../services/weatherService";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);

  // Automatically fetch autocomplete list as you type
  useEffect(() => {
    const loadSuggestions = async () => {
      if (query.trim().length >= 2) {
        const results = await fetchSuggestions(query);
        setSuggestions(results);
      } else {
        setSuggestions([]);
      }
    };

    const timer = setTimeout(() => {
      loadSuggestions();
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setSuggestions([]); 
    }
  };

  const handleSelectSuggestion = (locationStr) => {
    onSearch(locationStr); 
    setQuery("");          
    setSuggestions([]);    
  };

  return (
    <div className="search-container" style={{ position: "relative" }}>
      <form onSubmit={handleSubmit} className="search-box">
        <input 
          type="text" 
          placeholder="Search city or village..." 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit" className="icon-button" aria-label="Search">
          <FaSearch className="search-icon" size={18} />
        </button>
      </form>

      {/* --- DROPDOWN ELEMENT FOR ALL VILLAGES & CITIES --- */}
      {suggestions.length > 0 && (
        <ul className="suggestions-dropdown">
          {suggestions.map((item) => (
            <li 
              key={item.id || `${item.name}-${item.lat}`} 
              className="suggestion-item"
              onClick={() => handleSelectSuggestion(`${item.name}, ${item.region}`)}
            >
              <strong>{item.name}</strong>, <span style={{ color: "rgba(248,251,255,0.6)" }}>{item.region}, {item.country}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;