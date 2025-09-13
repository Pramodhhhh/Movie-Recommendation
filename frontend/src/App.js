import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieDetails from "./pages/MovieDetails";
import Recommendations from "./pages/Recommendations";
import Favorites from "./pages/Favorites";
import Watchlist from "./pages/Watchlist";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp"; // 🔹 Imported SignUp
import "./styles.css";

const API_URL = "https://www.omdbapi.com/?apikey=fdad4562&s=";

const App = () => {
  const [movies, setMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [watchlist, setWatchlist] = useState([]);

  const searchMovies = async (query) => {
    try {
      const response = await axios.get(`${API_URL}${query}`);
      setMovies(response.data.Search || []);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const toggleFavorite = (movie) => {
    setFavorites((prev) =>
      prev.some((fav) => fav.imdbID === movie.imdbID)
        ? prev.filter((fav) => fav.imdbID !== movie.imdbID)
        : [...prev, movie]
    );
  };

  const toggleWatchlist = (movie) => {
    setWatchlist((prev) =>
      prev.some((item) => item.imdbID === movie.imdbID)
        ? prev.filter((item) => item.imdbID !== movie.imdbID)
        : [...prev, movie]
    );
  };

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Navigate to="/signin" replace />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} /> {/* 🔹 New route */}

          <Route
            path="/home"
            element={
              <>
                <Navbar favoritesCount={favorites.length} watchlistCount={watchlist.length} />
                <SearchBar onSearch={searchMovies} />
                <MovieList
                  movies={movies}
                  onToggleFavorite={toggleFavorite}
                  onToggleWatchlist={toggleWatchlist}
                  favorites={favorites}
                  watchlist={watchlist}
                />
              </>
            }
          />

          <Route path="/movie/:id" element={<MovieDetails />} />

          <Route
            path="/favorites"
            element={
              <>
                <Navbar favoritesCount={favorites.length} watchlistCount={watchlist.length} />
                <Favorites
                  favorites={favorites}
                  onToggleFavorite={toggleFavorite}
                />
              </>
            }
          />

          <Route
            path="/watchlist"
            element={
              <>
                <Navbar favoritesCount={favorites.length} watchlistCount={watchlist.length} />
                <Watchlist
                  watchlist={watchlist}
                  removeFromWatchlist={(id) =>
                    setWatchlist((prev) =>
                      prev.filter((movie) => movie.imdbID !== id)
                    )
                  }
                />
              </>
            }
          />

          <Route
            path="/recommendations"
            element={
              <>
                <Navbar favoritesCount={favorites.length} watchlistCount={watchlist.length} />
                <Recommendations />
              </>
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
