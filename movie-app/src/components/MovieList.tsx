/**
 * MovieList-komponenten visar en lista med filmer.
 * Den tar emot en array av Movie-objekt och visar varje film
 * som ett MovieCard inne i en lista.
 * 
 * Men om inga filmer finns visas istället en text: "Inga filmer hittades".
 */

import MovieCard from "./MovieCard.js";
import './MovieList.css';
import { Movie } from "../types";

interface MoviePropsList {
  movies: Movie[];
}
export default function MovieList({ movies }: MoviePropsList) {
  if (!movies.length) return <p>Inga filmer hittades</p>;

  return (
    <main className="movie-list">
      <ul>
        {movies.map((m) => (
          <li key={m.id}>
            <MovieCard movie={m} />
          </li>
        ))}
      </ul>
    </main>
  );
}
