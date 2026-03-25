export function NumRes({ movies = [] }) {
  const count = movies.length;
  return (
    <p className="num-results">
      Found <strong>{count}</strong> results
    </p>
  );
}
