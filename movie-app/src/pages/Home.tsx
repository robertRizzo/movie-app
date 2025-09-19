/**
 * Home-sidan visar alla filmer med sök- och filtermöjligheter.
 * - Hämtar genres en gång vid start
 * - Hämta och uppdatera filmer när filter eller sida ändras
 * - Stöd för infinite scroll
 * - Visar filmer i ett rutnät med MovieCard-komponenter
 */

import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { fetchGenres, discoverMovies, fetchMovies } from "../api.js";
import MovieCard from "../components/MovieCard.js";
import './home.css';
import '../components/Navbar.css';
import { Movie, Genre, DiscoverResponse, MovieResponse } from "../types";

export default function Home() {
  const [genres, setGenres] = useState<Genre[]>([]);
  const [query, setQuery] = useState<string>("");
  const [selectedGenre, setSelectedGenre] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [rating, setRating] = useState<string>("");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [showFilter, setShowFilter] = useState<boolean>(false);

  const location = useLocation();

  useEffect(() => {
    fetchGenres().then((data: { genres?: Genre[] }) => setGenres(data.genres ?? []));
  }, []);

  const fetchMoviesFromApi = async (reset = false) => {
    let results: MovieResponse | DiscoverResponse;

    if (query.trim() !== "") {
      results = await fetchMovies(query);
      setTotalPages(1); 
    } else {
      results = await discoverMovies({
        genre: selectedGenre,
        year,
        rating,
        page,
      });
      setTotalPages(results.total_pages ?? 1);
    }

    if (reset) {
      setMovies(results.results ?? []);
    } else {
      setMovies((prev) => [...prev, ...(results.results ?? [])]);
    }
  };

  useEffect(() => {
    fetchMoviesFromApi(page === 1);
  }, [selectedGenre, year, rating, page]);

  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200 &&
        page < totalPages &&
        query.trim() === "" 
      ) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [page, totalPages, query]);

  const handleSearch = async () => {
    setPage(1);
    setMovies([]); 
    await fetchMoviesFromApi(true);
  };

  return (
    <main className="home-container">
      <h1 className="toggle-filter" onClick={() => setShowFilter(!showFilter)}>
        Sök filmer
      </h1>

      {/* Filterformulär */}
      {showFilter && (
        <form
          className="filter-form"
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
        >
          <label>
            Titel:
            <input
              type="text"
              placeholder="Sök på titel..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <label>
            Genre:
            <select
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
            >
              <option value="">Välj genre</option>
              {genres.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Årtal:
            <input
              type="number"
              placeholder="Årtal"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            />
          </label>

          <label>
            Min. betyg (1-10):
            <input
              type="number"
              placeholder="Min. betyg (1-10)"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              min="1"
              max="10"
              step="0.1"
            />
          </label>

          <button type="submit">Sök</button>
        </form>
      )}

      {/* Filmlista */}
      <section className="movies-grid" aria-label="Filmlista">
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            state={{ from: location.pathname + location.search }}
            className="movie-link"
          >
            <MovieCard movie={movie} />
          </Link>
        ))}
      </section>

      {/* Visar antal */}
      <p className="movie-count">
        Visar {movies.length} {query ? "filmer" : `av ${totalPages * 20} filmer`}
      </p>
    </main>
  );
}
