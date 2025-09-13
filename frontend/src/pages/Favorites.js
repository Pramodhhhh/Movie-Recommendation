import React from "react";
import MovieCard from "../components/MovieCard";

const Favorites = ({ favorites, onToggleFavorite }) => {
  return (
    <div className="favorites-page">
      <h2>❤️ My Favorite Movies</h2>
      {favorites.length > 0 ? (
        <div className="movie-list">
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} onToggleFavorite={onToggleFavorite} favorites={favorites} />
          ))}
        </div>
      ) : (
        <p>No favorite movies yet.</p>
      )}
    </div>
  );
};

export default Favorites;
