import React from "react";
import "./PropsEx.css";
export default function PropsEx(movie) {
  return (
    <div>
      <div className="card">
        <div className="image-wrapper">
          <span className="number-badge">{movie.number}</span>
          <img src={movie.url} alt="OG" />
        </div>
        <h2>Movie : {movie.name}</h2>
        <h3>Rating : {movie.rating}/5 ⭐</h3>
      </div>
    </div>
  );
}
