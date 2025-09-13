import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({
  movie,
  onToggleFavorite,
  favorites = [],
  onToggleWatchlist,
  watchlist = []
}) => {
  const isFavorite = favorites.some((fav) => fav.imdbID === movie.imdbID);
  const isInWatchlist = watchlist.some((item) => item.imdbID === movie.imdbID);


  return (
    <div className="movie-card">
      <img src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.jpg"} alt={movie.Title} />
      <h3>
        <Link to={`/movie/${movie.imdbID}`} className="movie-link">
          {movie.Title}
        </Link>
      </h3>

      <button className="fav-button" onClick={() => onToggleFavorite(movie)}>
        {isFavorite ? "💔 Remove" : "❤️ Add to Favorites"}
      </button>

      <button className="watchlist-button" onClick={() => onToggleWatchlist(movie)}>
        {isInWatchlist ? "✔️ Added" : "➕ Add to Watchlist"}
      </button>
    </div>
  );
};

export default MovieCard;
