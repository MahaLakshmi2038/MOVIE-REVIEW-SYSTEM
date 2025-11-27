import { useState } from "react";
import Navbar from "./components/Navbar";
import MovieList from "./components/MovieList";
import AddReview from "./components/AddReview";
import ReviewList from "./components/ReviewList";
import { movies as movieData } from "./data";

function App() {

  const [movies, setMovies] = useState(movieData);

  // POST → Add review
  const addReview = (movieIndex, rating) => {
    const updated = [...movies];
    updated[movieIndex].reviews.push(rating);
    setMovies(updated);
  };

  // DELETE → Remove review
  const deleteReview = (movieIndex, reviewIndex) => {
    const updated = [...movies];
    updated[movieIndex].reviews.splice(reviewIndex, 1);
    setMovies(updated);
  };

  return (
    <div>
      <Navbar/>

      {movies.map((movie, index) => (
        <div key={movie.id} style={{margin:"20px 0", padding:"10px", borderBottom:"1px solid #ccc"}}>
          
          <h2>{movie.name}</h2>

          {/* Display movie card */}
          <MovieList movies={[movie]} />
          
          {/* Add review form */}
          <AddReview onAdd={(rating)=>addReview(index, rating)} />

          {/* Reviews List */}
          <ReviewList 
            reviews={movie.reviews} 
            onDelete={(rIndex)=>deleteReview(index, rIndex)}
          />
        </div>
      ))}

    </div>
  );
}

export default App;