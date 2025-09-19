/**
 * Favorites-sidan visar alla filmer som lagts till som favoriter.
 * - Hämtar favoriter från localStorage när sidan laddas
 * - Visar varje favorti som ett MovieCard
 * - Ger möjlighet att ta bort en favorit (uppdaterar både state och localStorage)
 */

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard.js";
import "./Favorites.css";
import { Movie } from "../types.js";

export default function Favorites() {
  const [favorites, setFavorites] = useState<Movie[]>([]);

    useEffect(() => {
    const stored: Movie[] = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(stored);
  }, []);

  const removeFavorite = (id: number) => {
    const updated = favorites.filter((fav) => fav.id !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (favorites.length === 0) {
    return <p className="empty-favorites">Du har inga favoriter ännu ❤️</p>;
  }

  return (
    <main className="favorites-container">
      <h1>Mina Favoriter</h1>
      <div className="favorites-grid">
        {favorites.map((movie) => (
          <article key={movie.id} className="favorite-item">
            <Link to={`/movie/${movie.id}`} className="movie-link">
              <MovieCard movie={movie} />
            </Link>
            <button
              className="remove-btn"
              onClick={() => removeFavorite(movie.id)}
              aria-label={`Ta bort ${movie.title} från favoriter`}
            >
              ❌ Ta bort
            </button>
          </article>
        ))}
      </div>
    </main>
  );
}
