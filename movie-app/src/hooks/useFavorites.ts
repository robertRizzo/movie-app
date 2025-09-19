/**
 * useFavorites är en hook som hanterar favoriter:
 * - Sparar och hämtar från localStorage (via useEffect och setItem)
 * - Håller koll på om filmen är favorit (med isFavorite)
 * - Lägger till/tar bort filmer (via toggleFavorite)
 */

import { useState, useEffect } from "react";
import { Movie } from "../types";

export function useFavorites(movie?: Movie) {
  const [favorites, setFavorites] = useState<Movie[]>([]);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const stored: Movie[] = JSON.parse(localStorage.getItem("favorites") || "[]");
    setFavorites(stored);

    if (movie) {
      setIsFavorite(stored.some((fav) => fav.id === movie.id));
    }
  }, [movie]);

  const toggleFavorite = (targetMovie?: Movie) => {
    const currentMovie = targetMovie || movie;
    if (!currentMovie) return;

    let updated: Movie[];
    if (favorites.some((fav) => fav.id === currentMovie.id)) {
      updated = favorites.filter((fav) => fav.id !== currentMovie.id);
      setIsFavorite(false);
    } else {
      updated = [...favorites, currentMovie];
      setIsFavorite(true);
    }

    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return { favorites, isFavorite, toggleFavorite };
}
