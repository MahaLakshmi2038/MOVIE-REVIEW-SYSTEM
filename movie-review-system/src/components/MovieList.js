import MovieCard from "./MovieCard";

function MovieList({ movies }) {
  return (
    <div style={{ display:"flex", gap:"15px", flexWrap:"wrap", margin:"15px" }}>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;