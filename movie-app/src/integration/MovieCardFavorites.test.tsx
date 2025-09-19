import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import MovieCard from "../components/MovieCard";
import { Movie } from "../types";

const mockMovie: Movie = {
  id: 1,
  title: "Test Movie",
  vote_average: 8.5,
  poster_path: "/test.jpg",
  overview: "A test overview",
  release_date: "2025-01-01",
};

describe("Integration: MovieCard + Favorites", () => {
  beforeEach(() => {
    localStorage.clear(); 
  });

  it("lägger till och tar bort en favorit när man klickar på hjärtat", () => {
    render(
      <BrowserRouter>
        <MovieCard movie={mockMovie} />
      </BrowserRouter>
    );

    const heartBtn = screen.getByRole("button", {
      name: new RegExp(`lägg till ${mockMovie.title} i favoriter|ta bort ${mockMovie.title} i favoriter`, "i")
    });

    fireEvent.click(heartBtn);
    expect(heartBtn.getAttribute("aria-label")).toBe(`Ta bort ${mockMovie.title} i favoriter`);

    const stored = JSON.parse(localStorage.getItem("favorites") || "[]");
    expect(stored).toHaveLength(1);
    expect(stored[0].id).toBe(mockMovie.id);

    fireEvent.click(heartBtn);
    expect(heartBtn.getAttribute("aria-label")).toBe(`Lägg till ${mockMovie.title} i favoriter`);

    const empty = JSON.parse(localStorage.getItem("favorites") || "[]");
    expect(empty).toHaveLength(0);
  });
});

