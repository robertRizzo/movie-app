import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter } from "react-router-dom"; 
import MovieCard from "../MovieCard";
import { Movie } from "../../types";

describe("MovieCard", () => {
  const mockMovie: Movie = {
    id: 1,
    title: "Testfilm",
    vote_average: 8.5,
    poster_path: "/test.jpg",
    overview: "A test movie overview",
    release_date: "2025-01-01",
  };

  it("renderar filmtitel", () => {
    render(
      <MemoryRouter>
        <MovieCard movie={mockMovie} />
      </MemoryRouter>
    );

    expect(screen.getByText("Testfilm")).toBeInTheDocument();
  });
});
