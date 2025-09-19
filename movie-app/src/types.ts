/**
 * Detta är typer och interface för filmer, genrer och API-respons.
 * TypeScript kan förstå vilken data man jobbar med tack vare dessa typer/interfaces.
 */

export interface Movie {
  id: number;
  title: string;
  vote_average: number;
  poster_path: string;
  overview?: string;
  release_date: string;
  total_results?: number;
}

export interface Genre {
  id: number;
  name: string;
}

export interface DiscoverResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results?: number;
}

export interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  genres: { id: number; name: string }[];
}

export interface MovieDetails extends Movie {
  overview: string;
  release_date: string;
  genres: Genre[];
}

export interface MovieResponse {
  page: number;
  total_pages: number;
  results: Movie[];

}

