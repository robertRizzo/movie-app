import { renderHook, act } from "@testing-library/react";
import { useFavorites } from "../useFavorites";
import { Movie } from "../../types";

describe("useFavorites", () => {
  const mockMovie: Movie = {
    id: 1,
    title: "Test Movie",
    vote_average: 8.5,
    poster_path: "/test.jpg",
    overview: "A test movie overview",
    release_date: "2025-01-01",
  };

  beforeEach(() => {
    localStorage.clear();
  });

  it("bör hämta initiala favoriter från localStorage", () => {
    localStorage.setItem("favorites", JSON.stringify([mockMovie]));

    const { result } = renderHook(() => useFavorites());

    expect(result.current.favorites).toEqual([mockMovie]);
  });

  it("bör lägga till en favorit", () => {
    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(mockMovie);
    });

    expect(result.current.favorites).toEqual([mockMovie]);
    expect(result.current.isFavorite).toBe(true);
    expect(JSON.parse(localStorage.getItem("favorites")!)).toEqual([mockMovie]);
  });

  it("bör ta bort en favorit", () => {
    localStorage.setItem("favorites", JSON.stringify([mockMovie]));

    const { result } = renderHook(() => useFavorites());

    act(() => {
      result.current.toggleFavorite(mockMovie);
    });

    expect(result.current.favorites).toEqual([]);
    expect(result.current.isFavorite).toBe(false);
    expect(JSON.parse(localStorage.getItem("favorites")!)).toEqual([]);
  });
});
