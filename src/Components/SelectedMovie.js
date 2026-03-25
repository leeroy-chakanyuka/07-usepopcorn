import { useState, useEffect, useRef } from "react";
import { Loader } from "./Loader";
import StarRating from "./StarRating";

export function SelectedMovie({
  id,
  onCloseMovie,
  handleWatched,
  watched,
}) {
  const [movie, setMovie] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [userRating, setUserRating] = useState("");

  const countRef = useRef(0);

  useEffect(
    function () {
      if (userRating) countRef.current = countRef.current + 1;
    },
    [userRating]
  );

  const isWatched = watched.map((movie) => movie.imdbID).includes(id);
  const watchedUserRating = watched.find(
    (movie) => movie.imdbID === id
  )?.userRating;

  useEffect(
    function () {
      async function getMovie() {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=975f8449&i=${id}`
        );

        const data = await response.json();

        setMovie(data);
      }
      getMovie();
    },
    [id]
  );

  useEffect(
    function () {
      function callback(e) {
        if (e.code === "Escape") {
          onCloseMovie();
        }
      }
      document.addEventListener("keydown", callback);
      return function () {
        document.removeEventListener("keydown", callback);
      };
    },
    [onCloseMovie]
  );

  function handleAdd() {
    const newMovie = {
      imdbID: id,
      title: movie.Title,
      year: movie.Year,
      poster: movie.Poster,
      imdbRating: Number(movie.imdbRating),
      runtime: movie.Runtime ? Number(movie.Runtime.split(" ").at(0)) : null,
      userRating: userRating,
      countRatingDecisions: countRef.current,
    };

    handleWatched(newMovie);
    onCloseMovie();
  }

  useEffect(
    function () {
      if (!movie.Title) return;
      document.title = `MOVIE : ${movie.Title}`;

      return function () {
        document.title = `usePopcorn`;
      };
    },
    [movie.Title]
  );

  return (
    <div className="details">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <header>
            <button className="btn-back" onClick={onCloseMovie}>
              {" "}
              &larr;{" "}
            </button>
            <img src={movie.Poster} alt={`Poster of ${movie.poster} movie`} />
            <div className="details-overview">
              <h2>{movie.Title}</h2>
              <p>
                {movie.Released} &bull; {movie.Runtime}
              </p>
              <p>{movie.Genre}</p>
              <p>
                <span>⭐</span> {movie.imdbRating} IMDb Rating
              </p>
            </div>
          </header>

          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating
                    maxRating={10}
                    size={24}
                    onSetRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button className="btn-add" onClick={handleAdd}>
                      + Add to List
                    </button>
                  )}
                </>
              ) : (
                <p>
                  You rated this movie {watchedUserRating} <span>⭐️</span>
                </p>
              )}
            </div>
            <p>
              <em>{movie.Plot}</em>
            </p>
            <p>Starring : {movie.Actors}</p>
            <p>Directed By {movie.Director}</p>
          </section>
        </>
      )}
    </div>
  );
}
