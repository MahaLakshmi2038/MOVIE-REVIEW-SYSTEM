function MovieCard({ movie }) {

  const avgRating = movie.reviews.length > 0 
      ? (movie.reviews.reduce((a,b)=>a+b,0) / movie.reviews.length).toFixed(1)
      : "No Ratings";

  return (
    <div style={{
      border:"1px solid #ccc",
      padding:"12px",
      margin:"10px",
      borderRadius:"8px",
      width:"250px"
    }}>
      <h3>{movie.name}</h3>
      <p>⭐ Average Rating: {avgRating}</p>
    </div>
  );
}

export default MovieCard;