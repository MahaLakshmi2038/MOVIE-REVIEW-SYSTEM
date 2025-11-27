function ReviewList({ reviews, onDelete }) {
  return (
    <ul style={{ marginTop:"10px" }}>
      {reviews.map((r, index) => (
        <li key={index} style={{marginBottom:"5px"}}>
          ⭐ {r} 
          <button 
            onClick={() => onDelete(index)}
            style={{marginLeft:"10px", padding:"3px 7px"}}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ReviewList;