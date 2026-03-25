export function MovieList({ movies, setSelectedID, onCloseMovie }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <Movie
          movie={movie}
          key={movie.imdbID}
          setSelectedID={setSelectedID}
          onCloseMovie={onCloseMovie}
        />
      ))}
    </ul>
  );
}
export function Movie({ movie, setSelectedID, onCloseMovie }) {
  return (
    <li key={movie.imdbID} onClick={() => setSelectedID(movie.imdbID)}>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>📅</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}
