import React, { useState } from "react";
import axios from "axios";
import MovieCard from "../components/MovieCard";
import "./Home.css";

const API_URL = "https://www.omdbapi.com/?apikey=fdad4562&s=";

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const searchMovies = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(`${API_URL}${searchTerm}`);
      if (res.data.Search) {
        setMovies(res.data.Search);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.error("Error searching movies:", error);
    }
  };

  const toggleFavorite = (movie) => {
    const isFav = favorites.find((fav) => fav.imdbID === movie.imdbID);
    if (isFav) {
      setFavorites(favorites.filter((fav) => fav.imdbID !== movie.imdbID));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  return (
    <div className="home-container">
      <form onSubmit={searchMovies} className="search-form">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">🔍</button>
      </form>

      <div className="favorites-dropdown">
        <span>⭐ Favorites ({favorites.length})</span>
        <div className="dropdown-content">
          {favorites.length === 0 ? (
            <p>No favorites yet.</p>
          ) : (
            favorites.map((movie) => (
              <p key={movie.imdbID}>{movie.Title}</p>
            ))
          )}
        </div>
      </div>

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            isFavorite={favorites.some((fav) => fav.imdbID === movie.imdbID)}
            toggleFavorite={toggleFavorite}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
