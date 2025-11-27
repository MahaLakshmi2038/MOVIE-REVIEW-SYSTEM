import { useState } from "react";

function AddReview({ onAdd }) {

  const [rating, setRating] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(Number(rating));   // POST → add new review
    setRating("");           // clear input
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop:"10px" }}>
      <input 
        type="number" 
        placeholder="Enter Rating 1-5"
        value={rating}
        onChange={(e)=>setRating(e.target.value)}
        min="1" max="5" required
        style={{padding:"5px", marginRight:"10px"}}
      />
      <button type="submit" style={{padding:"5px 10px"}}>Add Review</button>
    </form>
  );
}

export default AddReview;