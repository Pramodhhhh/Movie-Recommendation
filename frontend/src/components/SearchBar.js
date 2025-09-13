import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom"; // ✅ add this
import "./SearchBar.css";

const API_URL = "https://www.omdbapi.com/?apikey=fdad4562&s=";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate(); // ✅ initialize

  // Fetch movie suggestions
  const handleSearch = async (input) => {
    setQuery(input);
    if (input.length > 2) {
      try {
        const response = await axios.get(`${API_URL}${input}`);
        if (response.data.Search) {
          setSuggestions(response.data.Search.map((movie) => movie.Title));
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        setSuggestions([]);
      }
    } else {
      setSuggestions([]);
    }
  };

  // Handle search button click
  const handleSearchClick = () => {
    if (query.trim() !== "") {
      onSearch(query);
      setSuggestions([]);
    }
  };

  // Select suggestion from the list
  const handleSelectSuggestion = (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
    onSearch(suggestion);
  };

  // Navigate to Recommendations page
  const handleRecommendationsClick = () => {
    navigate("/recommendations");
  };

  return (
    <div className="search-container">
      <div className="search-controls">
        <input
          type="text"
          placeholder="Search for movies..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="search-input"
          onKeyDown={(e) => e.key === "Enter" && handleSearchClick()}
        />
        <button className="search-button" onClick={handleSearchClick}>
          🔍
        </button>
        <button className="recommendations-button" onClick={handleRecommendationsClick}>
          ⭐ Recommendations
        </button>
      </div>

      {suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((suggestion, index) => (
            <li key={index} onClick={() => handleSelectSuggestion(suggestion)}>
              {suggestion}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
