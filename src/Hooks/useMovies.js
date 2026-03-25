import React from "react";
import { useEffect, useState } from "react";

export function useMovies({ query }) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [movies, setMovies] = useState([]);

  useEffect(
    function () {
      async function fetchMovies() {
        try {
          setError("");
          const response = await fetch(
            `http://www.omdbapi.com/?i=tt3896198&apikey=975f8449&s=${query}`
          );

          if (!response.ok) {
            throw new Error("something went wrong, please reload");
          }
          const data = await response.json();

          if (data.Response === "False") {
            throw new Error("Movie not found");
          }
          setMovies(data.Search);

          setIsLoading(false);
        } catch (error) {
          setIsLoading(false);
          console.error(error);
          setError(error.message);
        }
      }
      fetchMovies();
    },
    [query]
  );

  return { movies, isLoading, error };
}
