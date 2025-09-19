/**
 * Denna fil innehåler MovieCard-komponenten som visar en enskild film som ett "card"
 * I kortet så finns det: 
 * - Filmens posterbild
 * - Titel och IMDB-betyg
 * - En hjärtknapp för att lägga till/ta bort filmen från favoriter
 * Man kan klicka överallt på kortet och då komma till en detaljsida för filmen
 */

import { Link } from "react-router-dom";
import { Movie } from "../types";
import { useFavorites } from "../hooks/useFavorites"; 
import "./MovieCard.css";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  
  const { isFavorite, toggleFavorite } = useFavorites(movie);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();  
    e.stopPropagation(); 
    toggleFavorite();   
  };

  return (
    <Link to={`/movie/${movie.id}`} className="movie-link">
      <div className="movie-card">
        <img
          src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
          alt={`Film poster för ${movie.title}`}
          className="movie-img"
        />

        
        <button
          className="heart-btn"
          onClick={handleClick}
          aria-label={
            isFavorite
              ? `Ta bort ${movie.title} från favoriter`
              : `Lägg till ${movie.title} i favoriter`
          }
        >
          {isFavorite ? "❤️" : "🤍"}
        </button>

        <div className="movie-info">
          <h2 className="movie-title">{movie.title}</h2>
          <p className="movie-rating">
            <strong>IMDB:</strong> {movie.vote_average.toFixed(1)} ⭐
          </p>
        </div>
      </div>
    </Link>
  );
}
