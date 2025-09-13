import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Recommendations.css";

const API_SEARCH_URL = "https://www.omdbapi.com/?apikey=fdad4562&s=";
const API_DETAIL_URL = "https://www.omdbapi.com/?apikey=fdad4562&i=";

const Recommendations = () => {
  const [movies, setMovies] = useState([]);
  const [filteredMovies, setFilteredMovies] = useState([]);
  const [genreFilter, setGenreFilter] = useState("");
  const [languageFilter, setLanguageFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [genres, setGenres] = useState([]);
  const [languages, setLanguages] = useState([]);

  useEffect(() => {
    fetchRecommendedMovies();
  }, []);

  useEffect(() => {
    filterMovies();
  }, [genreFilter, languageFilter, movies]);

  const fetchRecommendedMovies = async () => {
    try {
      const randomKeywords = ["batman", "avengers", "matrix", "inception", "spiderman","rrr","pushpa","harry potter"];
      const keyword = randomKeywords[Math.floor(Math.random() * randomKeywords.length)];
      const response = await axios.get(`${API_SEARCH_URL}${keyword}`);
      const movieList = response.data.Search || [];

      const detailedMovies = await Promise.all(
        movieList.map(async (movie) => {
          const detailRes = await axios.get(`${API_DETAIL_URL}${movie.imdbID}`);
          return detailRes.data;
        })
      );

      setMovies(detailedMovies);
      setFilteredMovies(detailedMovies);
      extractFilters(detailedMovies);
    } catch (error) {
      console.error("Error fetching recommended movies:", error);
    } finally {
      setLoading(false);
    }
  };

  const extractFilters = (movieList) => {
    const allGenres = new Set();
    const allLanguages = new Set();

    movieList.forEach((movie) => {
      movie.Genre?.split(", ").forEach((g) => allGenres.add(g));
      movie.Language?.split(", ").forEach((l) => allLanguages.add(l));
    });

    setGenres(Array.from(allGenres));
    setLanguages(Array.from(allLanguages));
  };

  const filterMovies = () => {
    let filtered = [...movies];

    if (genreFilter) {
      filtered = filtered.filter((movie) =>
        movie.Genre?.includes(genreFilter)
      );
    }

    if (languageFilter) {
      filtered = filtered.filter((movie) =>
        movie.Language?.includes(languageFilter)
      );
    }

    setFilteredMovies(filtered);
  };

  return (
    <div className="recommendations-container">
      <h2>Recommended Movies</h2>

      <div className="filters">
        <select value={genreFilter} onChange={(e) => setGenreFilter(e.target.value)}>
          <option value="">All Genres</option>
          {genres.map((genre, idx) => (
            <option key={idx} value={genre}>{genre}</option>
          ))}
        </select>

        <select value={languageFilter} onChange={(e) => setLanguageFilter(e.target.value)}>
          <option value="">All Languages</option>
          {languages.map((lang, idx) => (
            <option key={idx} value={lang}>{lang}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading recommendations...</p>
      ) : (
        <div className="movies-list">
          {filteredMovies.length > 0 ? (
            filteredMovies.map((movie) => (
              <Link to={`/movie/${movie.imdbID}`} key={movie.imdbID} className="movie-card">
                <img src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.jpg"} alt={movie.Title} />
                <div className="movie-info">
                  <h3>{movie.Title}</h3>
                  <p>{movie.Year}</p>
                </div>
              </Link>
            ))
          ) : (
            <p>No movies found for the selected filters.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Recommendations;
