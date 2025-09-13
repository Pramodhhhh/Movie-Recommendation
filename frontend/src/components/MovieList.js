import React from "react";
import MovieCard from "./MovieCard";

const MovieList = ({
  movies,
  onToggleFavorite,
  favorites,
  onToggleWatchlist,
  watchlist
}) => {
  return (
    <div className="movie-list">
      {movies.length > 0 ? (
        movies.map((movie) => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
            onToggleFavorite={onToggleFavorite}
            favorites={favorites}
            onToggleWatchlist={onToggleWatchlist}
            watchlist={watchlist}
          />
        ))
      ) : (
        <p>No movies found</p>
      )}
    </div>
  );
};

export default MovieList;
