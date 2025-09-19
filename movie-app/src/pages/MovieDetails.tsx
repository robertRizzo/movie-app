/**
 * MovieDetails-sidan visar all info om en enskild film.
 * - Hämtar filmens detaljer via API när sidan öppnas
 * - Visar titel, poster, beskrivning, genre och realesedatum
 * - Ger möjlighet att lägga till/ta bort filmen som favorit
 * - Har en tillbaka-knapp som tar användaren till föregående sida
 */

import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { fetchMovieDetails } from "../api";
import { MovieDetails as MovieDetailsType } from "../types";
import "./MovieDetails.css";

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [movie, setMovie] = useState<MovieDetailsType | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isFavorite, setIsFavorite] = useState<boolean>(false);

  useEffect(() => {
    if (!id) return;

    fetchMovieDetails(id).then((data: MovieDetailsType) => {
      setMovie(data);
      setLoading(false);

      const stored: MovieDetailsType[] =
        JSON.parse(localStorage.getItem("favorites") || "[]");
      setIsFavorite(stored.some((fav) => fav.id === data.id));
    });
  }, [id]);

  const toggleFavorite = () => {
    if (!movie) return;

    const stored: MovieDetailsType[] =
      JSON.parse(localStorage.getItem("favorites") || "[]");
    let updated: MovieDetailsType[];

    if (isFavorite) {
      updated = stored.filter((fav) => fav.id !== movie.id);
    } else {
      updated = [...stored, movie];
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
    setIsFavorite(!isFavorite);
  };

  if (loading) return <p>Laddar...</p>;
  if (!movie) return <p>Kunde inte hitta filmen</p>;

  return (
    <main className="movie-details-container">
      <button
        className="movie-details-back-btn"
        onClick={() => navigate(location.state?.from || "/")}
        aria-label="Gå tillbaka till föregående sida"
      >
        ← Tillbaka
      </button>

      <h1>{movie.title}</h1>

      <img
        src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
        alt={`Film: ${movie.title}`}
      />

      <p>{movie.overview}</p>

      <p>
        <b>Genre:</b> {movie.genres.map((g) => g.name).join(", ")}
      </p>

      <p>
        <b>Releasedatum:</b> {movie.release_date}
      </p>

      <button
        className="heart-btn"
        onClick={toggleFavorite}
        aria-label={isFavorite ? "Ta bort från favoriter" : "Lägg till i favoriter"}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </main>
  );
}
