/**
 * Denna fil innehåller funktioner som pratar med TMDB:s film-API.
 */

import { MovieDetails, MovieResponse, Genre } from "./types";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string;
const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchMovies(query = ""): Promise<MovieResponse> {
  const url = query
    ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=sv-SE`
    : `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=sv-SE`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Något gick fel när filmer hämtades");
  return res.json();
}

export async function fetchMovieDetails(id: string): Promise<MovieDetails> {
  const url = `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=sv-SE`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Kunde inte hämta detaljer");
  return res.json();
}

export async function fetchGenres(): Promise<{ genres: Genre[] }> {
  const url = `${BASE_URL}/genre/movie/list?api_key=${API_KEY}&language=sv-SE`;
  const res = await fetch(url);
  return res.json();
}

interface DiscoverParams {
  query?: string;
  genre?: string;
  year?: string;
  rating?: string;
  page?: number;
}

export async function discoverMovies({
  query,
  genre,
  year,
  rating,
  page = 1,
}: DiscoverParams): Promise<MovieResponse> {
  const url = new URL(`${BASE_URL}/discover/movie`);
  url.searchParams.set("api_key", API_KEY);
  url.searchParams.set("language", "sv-SE");
  url.searchParams.set("page", String(page));


  if (query) url.searchParams.set("query", query);
  if (genre) url.searchParams.set("with_genres", genre);
  if (year) url.searchParams.set("primary_release_year", year);
  if (rating) url.searchParams.set("vote_average.gte", rating);

  const res = await fetch(url);
  if (!res.ok) throw new Error("Kunde inte hämta filmer");
  return res.json();
}
