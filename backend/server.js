const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

// --- Fake Database ---
let movies = [
  {id: 1, name: "Inception", reviews:[5,4,4]},
  {id: 2, name: "Interstellar", reviews:[5,5,4,5]},
];

// ---------- GET all movies ----------
app.get("/movies", (req,res)=>{
  res.json(movies);
});

// ---------- POST add review to movie ----------
app.post("/movies/:id/review", (req,res)=>{
  const id = Number(req.params.id);
  const {rating} = req.body;

  const movie = movies.find(m=>m.id === id);
  if(movie){
    movie.reviews.push(rating);
    return res.json({message:"Review Added", movie});
  }
  res.status(404).json({message:"Movie Not Found"});
});

// ---------- DELETE review ----------
app.delete("/movies/:id/review/:index", (req,res)=>{
  const id = Number(req.params.id);
  const index = Number(req.params.index);

  const movie = movies.find(m=>m.id === id);
  if(movie){
    movie.reviews.splice(index,1);
    return res.json({message:"Review Deleted", movie});
  }
  res.status(404).json({message:"Movie Not Found"});
});

app.listen(5000, ()=> console.log("Server running on 5000"));
