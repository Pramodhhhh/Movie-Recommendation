import React from "react";
import { Link } from "react-router-dom";
import { FaFilm, FaSadTear } from "react-icons/fa";
import "./Watchlist.css";

const Watchlist = ({ watchlist, removeFromWatchlist }) => {
  return (
    <div className="watchlist-container">
      <h2>
        <FaFilm className="icon" /> My Watchlist
      </h2>
      {watchlist.length === 0 ? (
        <div className="empty-watchlist">
          <FaSadTear className="empty-icon" />
          <p>Your watchlist is currently empty.</p>
          <Link to="/home" className="browse-btn">
            Browse Movies
          </Link>
        </div>
      ) : (
        <div className="watchlist-grid">
          {watchlist.map((movie) => (
            <div key={movie.imdbID} className="movie-card">
              <Link to={`/movie/${movie.imdbID}`}>
                <img
                  src={movie.Poster !== "N/A" ? movie.Poster : "/placeholder.jpg"}
                  alt={movie.Title}
                />
                <div className="movie-info">
                  <h3>{movie.Title}</h3>
                  <p>{movie.Year}</p>
                </div>
              </Link>
              <button
                className="remove-button"
                onClick={() => removeFromWatchlist(movie.imdbID)}
              >
                Remove from Watchlist
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Watchlist;
